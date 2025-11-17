// ============================================
// BACKEND EXPRESS - SIMULADOR DE LOGS DO MIRO
// ============================================

const express = require('express');
const cors = require('cors');
const logRoutes = require('./routes/logRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rotas
app.use('/api', logRoutes);

// Healthcheck simples
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Miro Log Simulator' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});


// ============================================
// INICIALIZAÇÃO DO SERVIDOR
// ============================================

app.listen(PORT, () => {
  console.log('');
  console.log('🎨 =====================================');
  console.log('   SIMULADOR DE LOGS DO MIRO');
  console.log('=====================================');
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log('');
  console.log('📍 Endpoints disponíveis:');
  console.log(`   GET  http://localhost:${PORT}/health`);
  console.log(`   POST http://localhost:${PORT}/api/generate-log`);
  console.log(`   POST http://localhost:${PORT}/api/send-log`);
  console.log(`   POST http://localhost:${PORT}/api/send-batch`);
  console.log(`   POST http://localhost:${PORT}/api/simulate-workflow`);
  console.log('');
  console.log('=====================================');
});

module.exports = app;
