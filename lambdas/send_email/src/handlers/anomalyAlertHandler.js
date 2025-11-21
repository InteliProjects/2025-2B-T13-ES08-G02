// src/handlers/anomalyAlertHandler.js
const { validateConfig } = require('../config/env');
const {
  recordHasAnomaly,
  unmarshallNewImage,
  buildLogContext
} = require('../utils/dynamo');
const { analyzeLogWithGemini } = require('../services/geminiService');
const { sendAlertEmail } = require('../services/emailService');

/**
 * Fabrica um handler permitindo injetar dependencias para testes.
 */
function createHandleDynamoStream(deps = {}) {
  const {
    validate = validateConfig,
    hasAnomaly = recordHasAnomaly,
    unmarshall = unmarshallNewImage,
    buildContext = buildLogContext,
    analyze = analyzeLogWithGemini,
    sendEmail = sendAlertEmail,
    logger = console
  } = deps;

  return async function handleDynamoStream(event, context) {
    logger.log(
      'Event recebido do DynamoDB Streams:',
      JSON.stringify(event || {})
    );

    validate();

    const records = (event && event.Records) || [];
    const anomalyRecords = records.filter(hasAnomaly);

    if (anomalyRecords.length === 0) {
      logger.log('Nenhum registro com has_anomalies == true neste batch.');
      return;
    }

    logger.log(`Processando ${anomalyRecords.length} registro(s) com anomalia.`);

    const tasks = anomalyRecords.map(async (record, index) => {
      try {
        const item = unmarshall(record);
        const logContext = buildContext(item);

        logger.log(
          `Registro #${index} - contexto de log:`,
          JSON.stringify(logContext)
        );

        const geminiAnalysis = await analyze(logContext);

        const subject = `[ALERTA] Anomalia detectada no log (ID: ${logContext?.id || 'sem-id'})`;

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

        await sendEmail({ subject, textBody, htmlBody });

        logger.log(
          `E-mail de alerta enviado para registro ID=${logContext?.id || 'sem-id'}.`
        );
      } catch (err) {
        logger.error('Erro ao processar registro de anomalia:', err);
      }
    });

    await Promise.all(tasks);

    logger.log('Processamento do batch concluido.');
  };
}

/**
 * Pequena funcao utilitaria para escapar HTML no <pre>.
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const handleDynamoStream = createHandleDynamoStream();

module.exports = { handleDynamoStream, createHandleDynamoStream, escapeHtml };
