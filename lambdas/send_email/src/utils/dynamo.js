// src/utils/dynamo.js
const { unmarshall } = require('@aws-sdk/util-dynamodb');

/**
 * Converte o NewImage do registro em um objeto JS "normal".
 */
function unmarshallNewImage(record) {
  if (!record.dynamodb || !record.dynamodb.NewImage) return null;
  return unmarshall(record.dynamodb.NewImage);
}

/**
 * Lê o campo has_anomalies, considerando o formato:
 *  - has_anomalies: true
 *  - has_anomalies: { value: true }
 * (no DynamoDB original isso vira has_anomalies.value.BOOL == true)
 */
function extractHasAnomalies(item) {
  if (!item) return false;

  // Caso simples: boolean direto
  if (typeof item.has_anomalies === 'boolean') {
    return item.has_anomalies;
  }

  // Caso com objeto { value: true }
  if (
    item.has_anomalies &&
    typeof item.has_anomalies === 'object' &&
    'value' in item.has_anomalies
  ) {
    return Boolean(item.has_anomalies.value);
  }

  return false;
}

/**
 * Verifica se o registro da stream deve ser processado.
 */
function recordHasAnomaly(record) {
  if (record.eventSource !== 'aws:dynamodb') return false;
  if (!['INSERT', 'MODIFY'].includes(record.eventName)) return false;

  const item = unmarshallNewImage(record);
  if (!item) return false;

  return extractHasAnomalies(item);
}

/**
 * Monta um objeto de contexto do LOG, com campos mais comuns,
 * mas inclui também o item completo para referência.
 * Ajuste conforme o schema real da sua tabela.
 */
function buildLogContext(item) {
  if (!item) return null;

  const {
    id,
    log_id,
    logId,
    timestamp,
    created_at,
    level,
    message,
    log_message,
    ...rest
  } = item;

  return {
    id: id || log_id || logId || null,
    timestamp: timestamp || created_at || null,
    level: level || null,
    message: message || log_message || null,
    rawItem: item,
    extraFields: rest
  };
}

module.exports = {
  unmarshallNewImage,
  recordHasAnomaly,
  buildLogContext
};
