const test = require("node:test");
const assert = require("node:assert/strict");
const { marshall } = require("@aws-sdk/util-dynamodb");

const {
  createHandleDynamoStream,
  escapeHtml,
} = require("../../../../lambdas/send_email/src/handlers/anomalyAlertHandler");
const {
  recordHasAnomaly,
  unmarshallNewImage,
  buildLogContext,
} = require("../../../../lambdas/send_email/src/utils/dynamo");

test("recordHasAnomaly considera apenas eventos DynamoDB com flag verdadeira", () => {
  const recordOk = {
    eventSource: "aws:dynamodb",
    eventName: "INSERT",
    dynamodb: { NewImage: marshall({ has_anomalies: true }) },
  };

  const recordWrongSource = { ...recordOk, eventSource: "aws:sqs" };
  const recordNoFlag = {
    ...recordOk,
    dynamodb: { NewImage: marshall({ has_anomalies: false }) },
  };

  assert.equal(recordHasAnomaly(recordOk), true);
  assert.equal(recordHasAnomaly(recordWrongSource), false);
  assert.equal(recordHasAnomaly(recordNoFlag), false);
});

test("buildLogContext agrega campos padrao e extras", () => {
  const result = buildLogContext({
    id: "123",
    timestamp: "t1",
    level: "WARN",
    message: "algo",
    custom: "x",
  });

  assert.equal(result.id, "123");
  assert.equal(result.timestamp, "t1");
  assert.equal(result.level, "WARN");
  assert.equal(result.message, "algo");
  assert.equal(result.extraFields.custom, "x");
  assert.equal(result.rawItem.message, "algo");
});

test("escapeHtml protege caracteres especiais no corpo HTML", () => {
  const unsafe = '<tag attr="1">& " \' </tag>';
  assert.equal(
    escapeHtml(unsafe),
    "&lt;tag attr=&quot;1&quot;&gt;&amp; &quot; &#39; &lt;/tag&gt;"
  );
});

test("handler ignora batch sem anomalias mas valida configuracao", async () => {
  let validated = false;
  let emailSent = false;

  const handler = createHandleDynamoStream({
    validate: () => {
      validated = true;
    },
    hasAnomaly: () => false,
    unmarshall: () => ({}),
    buildContext: () => ({}),
    analyze: async () => "nao usado",
    sendEmail: async () => {
      emailSent = true;
    },
    logger: { log: () => {}, error: () => {} },
  });

  await handler({ Records: [{}, {}] });

  assert.equal(validated, true);
  assert.equal(emailSent, false);
});

test("handler monta e envia email quando encontra anomalia", async () => {
  let sentPayload;

  const handler = createHandleDynamoStream({
    validate: () => {},
    hasAnomaly: recordHasAnomaly,
    unmarshall: unmarshallNewImage,
    buildContext: buildLogContext,
    analyze: async (ctx) => `analise para ${ctx.id}`,
    sendEmail: async (payload) => {
      sentPayload = payload;
    },
    logger: { log: () => {}, error: () => {} },
  });

  const dynamoRecord = {
    eventSource: "aws:dynamodb",
    eventName: "INSERT",
    dynamodb: {
      NewImage: marshall({
        id: "log-1",
        has_anomalies: true,
        message: "alerta de teste",
      }),
    },
  };

  await handler({ Records: [dynamoRecord] });

  assert.ok(sentPayload, "email deve ser enviado");
  assert.match(sentPayload.subject, /\[ALERTA\]/);
  assert.match(sentPayload.textBody, /analise para log-1/);
  assert.match(sentPayload.htmlBody, /alerta de teste/);
});
