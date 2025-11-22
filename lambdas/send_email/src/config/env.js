// src/config/env.js

const config = {
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  alertEmailTo: process.env.ALERT_EMAIL_TO,
  alertEmailFrom: process.env.ALERT_EMAIL_FROM,
  awsRegion: process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || 'us-east-1'
};

function validateConfig() {
  const missing = [];

  if (!config.geminiApiKey) missing.push('GEMINI_API_KEY');
  if (!config.alertEmailTo) missing.push('ALERT_EMAIL_TO');
  if (!config.alertEmailFrom) missing.push('ALERT_EMAIL_FROM');

  if (missing.length > 0) {
    throw new Error(
      `Variáveis de ambiente obrigatórias ausentes: ${missing.join(', ')}`
    );
  }
}

module.exports = { config, validateConfig };
