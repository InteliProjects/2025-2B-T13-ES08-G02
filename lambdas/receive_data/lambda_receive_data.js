// ============================================
// LAMBDA DE INGESTÃO DE LOGS PMO METRÔ
// ============================================
// Recebe eventos HTTP do API Gateway, valida schema, calcula features derivadas
// e persiste logs normalizados no DynamoDB com o schema unificado.
// ============================================

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { randomUUID } = require("crypto");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

/**
 * Valida o schema do payload canônico recebido.
 * Campos obrigatórios: source, event_type, timestamp, payload
 * Campos opcionais: project_id, user_id
 * 
 * @param {Object} body - Payload recebido
 * @returns {{ valid: boolean, error?: string }} - Resultado da validação
 */
function validateSchema(body) {
  if (!body) {
    return { valid: false, error: "Payload não pode ser vazio" };
  }

  if (!body.source || typeof body.source !== 'string') {
    return { valid: false, error: "Campo obrigatório 'source' ausente ou inválido" };
  }

  if (!['miro', 'sharepoint'].includes(body.source.toLowerCase())) {
    return { valid: false, error: "Campo 'source' deve ser 'miro' ou 'sharepoint'" };
  }

  if (!body.event_type || typeof body.event_type !== 'string') {
    return { valid: false, error: "Campo obrigatório 'event_type' ausente ou inválido" };
  }

  if (!body.timestamp || typeof body.timestamp !== 'string') {
    return { valid: false, error: "Campo obrigatório 'timestamp' ausente ou inválido" };
  }

  // Valida formato ISO 8601 básico
  const timestampRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
  if (!timestampRegex.test(body.timestamp)) {
    return { valid: false, error: "Campo 'timestamp' deve estar no formato ISO 8601" };
  }

  if (!body.payload || typeof body.payload !== 'object') {
    return { valid: false, error: "Campo obrigatório 'payload' ausente ou inválido" };
  }

  return { valid: true };
}

/**
 * Calcula se a operação ocorreu em horário noturno (00h-05h no fuso horário de São Paulo/UTC-3).
 * 
 * @param {string} timestampISO - Timestamp em formato ISO 8601
 * @returns {boolean} - true se for entre 00h e 05h no horário local de SP
 */
function calculateIsNightOperation(timestampISO) {
  try {
    const date = new Date(timestampISO);
    
    // Converte para horário de São Paulo (UTC-3)
    // Nota: Em produção, considere usar uma biblioteca como date-fns-tz para lidar com DST
    const spOffset = -3 * 60; // UTC-3 em minutos
    const utcTime = date.getTime() + (date.getTimezoneOffset() * 60000);
    const spTime = new Date(utcTime + (spOffset * 60000));
    
    const hour = spTime.getUTCHours();
    return hour >= 0 && hour < 5;
  } catch (error) {
    console.warn(`Erro ao calcular is_night_operation: ${error.message}`);
    return false;
  }
}

/**
 * Calcula a variação percentual do orçamento.
 * 
 * @param {number} budgetOld - Orçamento antigo
 * @param {number} budgetNew - Orçamento novo
 * @returns {number|null} - Variação percentual ou null se não aplicável
 */
function calculateDeltaBudgetPercent(budgetOld, budgetNew) {
  if (budgetOld === undefined || budgetNew === undefined || budgetOld === null || budgetNew === null) {
    return null;
  }

  if (typeof budgetOld !== 'number' || typeof budgetNew !== 'number') {
    return null;
  }

  if (budgetOld === 0) {
    return null; // Evita divisão por zero
  }

  const delta = ((budgetNew - budgetOld) / budgetOld) * 100;
  return parseFloat(delta.toFixed(2));
}

/**
 * Calcula a diferença em dias entre duas datas.
 * 
 * @param {string} deadlineOld - Data antiga (ISO 8601 ou formato de data)
 * @param {string} deadlineNew - Data nova (ISO 8601 ou formato de data)
 * @returns {number|null} - Diferença em dias ou null se não aplicável
 */
function calculateDeltaDays(deadlineOld, deadlineNew) {
  if (!deadlineOld || !deadlineNew) {
    return null;
  }

  try {
    const dateOld = new Date(deadlineOld);
    const dateNew = new Date(deadlineNew);

    if (isNaN(dateOld.getTime()) || isNaN(dateNew.getTime())) {
      return null;
    }

    const diffTime = dateNew.getTime() - dateOld.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  } catch (error) {
    console.warn(`Erro ao calcular delta_days: ${error.message}`);
    return null;
  }
}

/**
 * Calcula a diferença de progresso.
 * 
 * @param {number} progressOld - Progresso antigo (0-100)
 * @param {number} progressNew - Progresso novo (0-100)
 * @returns {number|null} - Diferença de progresso ou null se não aplicável
 */
function calculateDeltaProgress(progressOld, progressNew) {
  if (progressOld === undefined || progressNew === undefined || progressOld === null || progressNew === null) {
    return null;
  }

  if (typeof progressOld !== 'number' || typeof progressNew !== 'number') {
    return null;
  }

  const delta = progressNew - progressOld;
  return parseFloat(delta.toFixed(2));
}

/**
 * Normaliza o timestamp para formato ISO 8601 padronizado.
 * 
 * @param {string} timestamp - Timestamp original
 * @returns {string} - Timestamp normalizado em ISO 8601
 */
function normalizeTimestamp(timestamp) {
  try {
    const date = new Date(timestamp);
    if (isNaN(date.getTime())) {
      // Se não conseguir parsear, retorna o timestamp original
      return timestamp;
    }
    return date.toISOString();
  } catch (error) {
    console.warn(`Erro ao normalizar timestamp: ${error.message}`);
    return timestamp;
  }
}

/**
 * Monta o objeto log_data normalizado com campos relevantes e features derivadas.
 * 
 * @param {Object} body - Payload original recebido
 * @returns {Object} - log_data normalizado
 */
function buildLogData(body) {
  const payload = body.payload || {};
  const timestamp = normalizeTimestamp(body.timestamp);

  // Campos básicos copiados
  const logData = {
    source: body.source.toLowerCase(),
    event_type: body.event_type,
    project_id: body.project_id || null,
    user_id: body.user_id || null,
  };

  // Feature derivada: is_night_operation
  logData.is_night_operation = calculateIsNightOperation(timestamp);

  // Features derivadas de orçamento
  if (payload.budget_old !== undefined || payload.budget_new !== undefined) {
    const deltaBudget = calculateDeltaBudgetPercent(payload.budget_old, payload.budget_new);
    if (deltaBudget !== null) {
      logData.delta_budget_percent = deltaBudget;
    }
  }

  // Features derivadas de cronograma/deadline
  if (payload.deadline_old || payload.deadline_new) {
    const deltaDays = calculateDeltaDays(payload.deadline_old, payload.deadline_new);
    if (deltaDays !== null) {
      logData.delta_days = deltaDays;
    }
  }

  // Features derivadas de progresso
  if (payload.progress_old !== undefined || payload.progress_new !== undefined) {
    const deltaProgress = calculateDeltaProgress(payload.progress_old, payload.progress_new);
    if (deltaProgress !== null) {
      logData.delta_progress = deltaProgress;
    }
  }

  // Features derivadas de delete em massa
  if (body.event_type === 'mass_delete' || payload.deleted_count !== undefined) {
    logData.batch_size = payload.deleted_count || 0;
    logData.entity_type = payload.entity_type || null;
  }

  // Copia campos adicionais do payload que podem ser úteis para análise
  // (mantém estrutura relevante sem duplicar tudo)
  if (payload.schedule) {
    logData.schedule = payload.schedule;
  }
  if (payload.risks) {
    logData.risks = payload.risks;
  }
  if (payload.benefits_structure) {
    logData.benefits_structure = payload.benefits_structure;
  }

  return logData;
}

/**
 * Handler principal da Lambda.
 * 
 * @param {Object} event - Evento do API Gateway
 * @returns {Object} - Resposta HTTP
 */
exports.handler = async (event) => {
  console.log("Evento Recebido:", JSON.stringify(event, null, 2));

  try {
    // Extrai o body do evento (API Gateway envia como string JSON)
    let body;
    if (typeof event.body === 'string') {
      try {
        body = JSON.parse(event.body);
      } catch (parseError) {
        return {
          statusCode: 400,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          },
          body: JSON.stringify({
            error: "Body inválido: não é um JSON válido",
            details: parseError.message
          })
        };
      }
    } else if (event.body) {
      body = event.body;
    } else {
      // Se não vier do API Gateway, assume que o evento é o próprio body
      body = event;
    }

    // Validação de schema
    const validation = validateSchema(body);
    if (!validation.valid) {
      return {
        statusCode: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
          error: validation.error
        })
      };
    }

    // Obtém nome da tabela da variável de ambiente
    const tableName = process.env.TABLE_NAME;
    if (!tableName) {
      console.error("Variável de ambiente TABLE_NAME não configurada");
      return {
        statusCode: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
          error: "Erro de configuração: TABLE_NAME não definida"
        })
      };
    }

    // Gera log_id único
    const logId = randomUUID();

    // Normaliza timestamp
    const timestamp = normalizeTimestamp(body.timestamp);

    // Monta log_data normalizado com features derivadas
    const logData = buildLogData(body);

    // Monta item para DynamoDB conforme schema definido
    const item = {
      log_id: logId,
      timestamp: timestamp,
      has_anomalies: {
        value: false,
        explanation: "Não processado"
      },
      log_data: logData
    };

    // Persiste no DynamoDB
    const command = new PutCommand({
      TableName: tableName,
      Item: item
    });

    await docClient.send(command);

    console.log(`Log persistido com sucesso: ${logId} (timestamp: ${timestamp})`);

    // Retorna HTTP 201 com log_id e timestamp
    return {
      statusCode: 201,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        log_id: logId,
        timestamp: timestamp
      })
    };

  } catch (error) {
    console.error("Erro ao processar log:", error);
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        error: "Erro interno ao processar log",
        details: error.message
      })
    };
  }
};
