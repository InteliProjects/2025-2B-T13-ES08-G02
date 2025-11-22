// index.js
const { handleDynamoStream } = require('./src/handlers/anomalyAlertHandler');

exports.handler = handleDynamoStream;