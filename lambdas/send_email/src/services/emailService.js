// src/services/emailService.js
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');
const { config } = require('../config/env');

const sesClient = new SESClient({ region: config.awsRegion });

async function sendAlertEmail({ subject, textBody, htmlBody }) {
  const params = {
    Source: config.alertEmailFrom,
    Destination: {
      ToAddresses: [config.alertEmailTo]
    },
    Message: {
      Subject: {
        Data: subject,
        Charset: 'UTF-8'
      },
      Body: {
        Text: {
          Data: textBody,
          Charset: 'UTF-8'
        },
        Html: {
          Data: htmlBody,
          Charset: 'UTF-8'
        }
      }
    }
  };

  const command = new SendEmailCommand(params);
  await sesClient.send(command);
}

module.exports = { sendAlertEmail };
