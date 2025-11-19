// src/handlers/anomalyAlertHandler.js
const { validateConfig } = require('../config/env');
const {
  recordHasAnomaly,
  unmarshallNewImage,
  buildLogContext
} = require('../utils/dynamo');
const { analyzeLogWithGemini } = require('../services/geminiService');
const { sendAlertEmail } = require('../services/emailService');

async function handleDynamoStream(event, context) {
  console.log('Event recebido do DynamoDB Streams:', JSON.stringify(event));

  // Garante que as variáveis de ambiente obrigatórias estão definidas.
  validateConfig();

  const records = event.Records || [];

  // Filtra apenas os registros que têm has_anomalies == true
  const anomalyRecords = records.filter(recordHasAnomaly);

  if (anomalyRecords.length === 0) {
    console.log('Nenhum registro com has_anomalies == true neste batch.');
    return;
  }

  console.log(`Processando ${anomalyRecords.length} registro(s) com anomalia.`);

  const tasks = anomalyRecords.map(async (record, index) => {
    try {
      const item = unmarshallNewImage(record);
      const logContext = buildLogContext(item);

      console.log(
        `Registro #${index} - contexto de log:`,
        JSON.stringify(logContext)
      );

      const geminiAnalysis = await analyzeLogWithGemini(logContext);

      const subject = `[ALERTA] Anomalia detectada no log (ID: ${logContext.id || 'sem-id'})`;

      const textBody = `
Uma anomalia foi detectada em um registro do DynamoDB.

Resumo (Gemini):
${geminiAnalysis}

Contexto (JSON):
${JSON.stringify(logContext, null, 2)}
      `.trim();

      const htmlBody = `
<html>
  <body>
    <h2>[ALERTA] Anomalia detectada no log</h2>

    <h3>Resumo (Gemini)</h3>
    <p>${geminiAnalysis.replace(/\n/g, '<br/>')}</p>

    <h3>Contexto (JSON)</h3>
    <pre style="white-space: pre-wrap; font-family: monospace;">
${escapeHtml(JSON.stringify(logContext, null, 2))}
    </pre>
  </body>
</html>
      `;

      await sendAlertEmail({ subject, textBody, htmlBody });

      console.log(
        `E-mail de alerta enviado para registro ID=${logContext.id || 'sem-id'}.`
      );
    } catch (err) {
      console.error('Erro ao processar registro de anomalia:', err);
    }
  });

  await Promise.all(tasks);

  console.log('Processamento do batch concluído.');
}

/**
 * Pequena função utilitária para escapar HTML no <pre>.
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

module.exports = { handleDynamoStream };
