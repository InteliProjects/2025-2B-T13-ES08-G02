// ============================================
// ROTAS DA API
// ============================================

const express = require('express');
const router = express.Router();
const MiroLogGenerator = require('../generators/MiroLogGenerator');
const WebhookService = require('../service/WebhookService');

// Health check
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Miro Log Simulator',
    timestamp: new Date().toISOString()
  });
});

// Gerar log (sem enviar)
router.post('/generate-log', (req, res) => {
  const { eventType } = req.body;

  let log;
  switch (eventType) {
    case 'created':
      log = MiroLogGenerator.generateCreatedLog();
      break;
    case 'updated':
      log = MiroLogGenerator.generateUpdatedLog();
      break;
    case 'moved':
      log = MiroLogGenerator.generateMovedLog();
      break;
    case 'deleted':
      log = MiroLogGenerator.generateDeletedLog();
      break;
    default:
      return res.status(400).json({ error: 'Tipo de evento inválido' });
  }

  console.log('📝 Log gerado:', eventType);
  res.json({
    success: true,
    log,
    generated_at: new Date().toISOString()
  });
});

// Enviar log para webhook (rota principal)
router.post('/send-log', async (req, res) => {
  const { eventType, webhookUrl } = req.body;

  if (!webhookUrl) {
    return res.status(400).json({ error: 'URL do webhook é obrigatória' });
  }

  // Gerar o log
  let log;
  switch (eventType) {
    case 'created':
      log = MiroLogGenerator.generateCreatedLog();
      break;
    case 'updated':
      log = MiroLogGenerator.generateUpdatedLog();
      break;
    case 'moved':
      log = MiroLogGenerator.generateMovedLog();
      break;
    case 'deleted':
      log = MiroLogGenerator.generateDeletedLog();
      break;
    default:
      return res.status(400).json({ error: 'Tipo de evento inválido' });
  }

  // Enviar para o webhook
  const result = await WebhookService.sendToWebhook(webhookUrl, {
    source: 'miro_simulator',
    timestamp: new Date().toISOString(),
    event: log
  });

  if (result.success) {
    res.json({
      success: true,
      message: 'Log enviado com sucesso',
      log,
      webhook_response: {
        status: result.status,
        attempt: result.attempt
      }
    });
  } else {
    res.status(500).json({
      success: false,
      message: 'Falha ao enviar log',
      error: result.error,
      log
    });
  }
});

// Enviar múltiplos logs
router.post('/send-batch', async (req, res) => {
  const { logs, webhookUrl } = req.body;

  if (!webhookUrl) {
    return res.status(400).json({ error: 'URL do webhook é obrigatória' });
  }

  if (!Array.isArray(logs) || logs.length === 0) {
    return res.status(400).json({ error: 'Lista de logs inválida' });
  }

  console.log(`📦 Enviando batch de ${logs.length} logs`);

  const results = [];
  for (const log of logs) {
    const result = await WebhookService.sendToWebhook(webhookUrl, {
      source: 'miro_simulator',
      timestamp: new Date().toISOString(),
      event: log
    });
    results.push(result);
  }

  const successCount = results.filter(r => r.success).length;

  res.json({
    success: true,
    total: logs.length,
    successful: successCount,
    failed: logs.length - successCount,
    results
  });
});

// Simular fluxo completo (criar → editar → mover)
router.post('/simulate-workflow', async (req, res) => {
  const { webhookUrl } = req.body;

  if (!webhookUrl) {
    return res.status(400).json({ error: 'URL do webhook é obrigatória' });
  }

  console.log('🎬 Iniciando simulação de workflow completo');

  const cardId = MiroLogGenerator.generateId();
  const userId = MiroLogGenerator.generateUserId();
  const boardId = '3458764595883030614';

  // 1. Criar card
  const createdLog = {
    event: 'item_created',
    timestamp: new Date().toISOString(),
    board_id: boardId,
    user_id: userId,
    item: {
      id: cardId,
      type: 'card',
      data: { title: 'Workflow Test Card', status: 'open' },
      position: { x: 100, y: 100 },
      created_at: new Date().toISOString()
    }
  };

  await WebhookService.sendToWebhook(webhookUrl, { source: 'miro_simulator', event: createdLog });
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 2. Editar card
  const updatedLog = {
    event: 'item_updated',
    timestamp: new Date().toISOString(),
    board_id: boardId,
    user_id: userId,
    item: {
      id: cardId,
      type: 'card',
      changes: {
        status: { old: 'open', new: 'in_progress' }
      },
      updated_at: new Date().toISOString()
    }
  };

  await WebhookService.sendToWebhook(webhookUrl, { source: 'miro_simulator', event: updatedLog });
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 3. Mover card
  const movedLog = {
    event: 'item_moved',
    timestamp: new Date().toISOString(),
    board_id: boardId,
    user_id: userId,
    item: {
      id: cardId,
      type: 'card',
      position: {
        old: { x: 100, y: 100 },
        new: { x: 300, y: 200 }
      },
      moved_at: new Date().toISOString()
    }
  };

  await WebhookService.sendToWebhook(webhookUrl, { source: 'miro_simulator', event: movedLog });

  res.json({
    success: true,
    message: 'Workflow completo simulado',
    card_id: cardId,
    events: ['created', 'updated', 'moved']
  });
});

module.exports = router;
