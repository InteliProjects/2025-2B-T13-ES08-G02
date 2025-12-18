// ============================================
// TESTE INTEGRADO: GERADOR DE LOGS + LAMBDA + DYNAMODB
// ============================================
// Este script testa:
// 1. Geração de logs pelo MetroLogGenerator
// 2. Envio de logs para a Lambda via API Gateway
// 3. Persistência dos dados no DynamoDB
// ============================================

const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");
const https = require("https");
const MetroLogGenerator = require("../../lambdas/receive_data/MetroLogGenerator");

// ============================================
// CONFIGURAÇÕES
// ============================================

// IMPORTANTE: Configure estas variáveis antes de executar os testes
// URL correta: api-projeto-auditoria com rota /logs (configurado no Terraform)
const API_GATEWAY_URL =
  process.env.API_GATEWAY_URL ||
  "https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs";
const TABLE_NAME = process.env.TABLE_NAME || "logs_pmo_metro";
const AWS_REGION = process.env.AWS_REGION || "us-east-2";

// ============================================
// CLIENTES AWS
// ============================================

const dynamoClient = new DynamoDBClient({ region: AWS_REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// ============================================
// FUNÇÕES AUXILIARES
// ============================================

/**
 * Faz uma requisição HTTP POST
 */
function httpPost(url, data) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const postData = JSON.stringify(data);

    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || 443,
      path: urlObj.pathname,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData),
      },
    };

    const req = https.request(options, (res) => {
      let body = "";

      res.on("data", (chunk) => {
        body += chunk;
      });

      res.on("end", () => {
        try {
          const parsedBody = body ? JSON.parse(body) : {};
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: parsedBody,
          });
        } catch (error) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body,
          });
        }
      });
    });

    req.on("error", (error) => {
      reject(error);
    });

    req.write(postData);
    req.end();
  });
}

/**
 * Busca um item no DynamoDB
 */
async function getDynamoItem(logId, timestamp) {
  try {
    const command = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        log_id: logId,
        timestamp: timestamp,
      },
    });

    const response = await docClient.send(command);
    return response.Item || null;
  } catch (error) {
    console.error(`❌ Erro ao buscar item no DynamoDB: ${error.message}`);
    throw error;
  }
}

/**
 * Aguarda um tempo específico (em milissegundos)
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ============================================
// TESTES
// ============================================

let testCount = 0;
let passCount = 0;
let failCount = 0;

function test(name, fn) {
  testCount++;
  console.log(`\n${"=".repeat(60)}`);
  console.log(`🧪 TESTE ${testCount}: ${name}`);
  console.log("=".repeat(60));

  return fn()
    .then(() => {
      passCount++;
      console.log(`✅ PASSOU: ${name}`);
    })
    .catch((error) => {
      failCount++;
      console.error(`❌ FALHOU: ${name}`);
      console.error(`   Erro: ${error.message}`);
      if (error.stack) {
        console.error(`   Stack: ${error.stack}`);
      }
    });
}

// ============================================
// TESTE 1: Validação do Gerador de Logs
// ============================================

async function teste1_validacao_gerador() {
  console.log("📝 Testando geração de diferentes tipos de logs...");

  // Testa geração de orçamento
  const budgetLog = MetroLogGenerator.generateBudgetChangeLog(false);
  if (!budgetLog.source || !budgetLog.event_type || !budgetLog.timestamp) {
    throw new Error("Log de orçamento não possui campos obrigatórios");
  }
  console.log("  ✓ Log de orçamento gerado corretamente");

  // Testa geração de cronograma
  const scheduleLog = MetroLogGenerator.generateScheduleChangeLog(false);
  if (!scheduleLog.payload.deadline_old || !scheduleLog.payload.deadline_new) {
    throw new Error("Log de cronograma não possui campos de deadline");
  }
  console.log("  ✓ Log de cronograma gerado corretamente");

  // Testa geração de delete em massa
  const massDeleteLog = MetroLogGenerator.generateMassDeleteLog(false);
  if (
    !massDeleteLog.payload.deleted_count ||
    massDeleteLog.payload.deleted_count <= 0
  ) {
    throw new Error("Log de delete em massa não possui contagem válida");
  }
  console.log("  ✓ Log de delete em massa gerado corretamente");

  // Testa geração aleatória
  const randomLog = MetroLogGenerator.generateLog("random");
  if (!randomLog.source || !randomLog.event_type) {
    throw new Error("Log aleatório não possui estrutura válida");
  }
  console.log("  ✓ Log aleatório gerado corretamente");
}

// ============================================
// TESTE 2: Envio para Lambda (Caminho Feliz)
// ============================================

async function teste2_envio_lambda_caminho_feliz() {
  if (!API_GATEWAY_URL) {
    throw new Error(
      "API_GATEWAY_URL não configurada. Configure a variável de ambiente."
    );
  }

  console.log(`📤 Enviando log para Lambda via ${API_GATEWAY_URL}...`);

  // Gera um log de orçamento normal
  const log = MetroLogGenerator.generateBudgetChangeLog(false);
  console.log("  📝 Log gerado:", JSON.stringify(log, null, 2));

  // Envia para a Lambda
  const response = await httpPost(API_GATEWAY_URL, log);

  if (response.statusCode !== 201) {
    throw new Error(
      `Status code esperado: 201, recebido: ${
        response.statusCode
      }. Resposta: ${JSON.stringify(response.body)}`
    );
  }

  if (!response.body.log_id || !response.body.timestamp) {
    throw new Error(
      `Resposta não contém log_id e timestamp. Resposta: ${JSON.stringify(
        response.body
      )}`
    );
  }

  console.log("  ✓ Lambda retornou HTTP 201");
  console.log(`  ✓ log_id: ${response.body.log_id}`);
  console.log(`  ✓ timestamp: ${response.body.timestamp}`);

  // Retorna os dados para uso em testes subsequentes
  return {
    logId: response.body.log_id,
    timestamp: response.body.timestamp,
    originalLog: log,
  };
}

// ============================================
// TESTE 3: Validação de Schema (Payload Inválido)
// ============================================

async function teste3_validacao_schema() {
  if (!API_GATEWAY_URL) {
    throw new Error(
      "API_GATEWAY_URL não configurada. Configure a variável de ambiente."
    );
  }

  console.log("📤 Enviando payload inválido para testar validação...");

  // Payload sem campos obrigatórios
  const invalidPayload = {
    source: "miro",
    // Faltando: event_type, timestamp, payload
  };

  const response = await httpPost(API_GATEWAY_URL, invalidPayload);

  if (response.statusCode !== 400) {
    throw new Error(
      `Status code esperado: 400, recebido: ${response.statusCode}. A validação deveria ter rejeitado o payload.`
    );
  }

  if (!response.body.error) {
    throw new Error('Resposta de erro não contém campo "error".');
  }

  console.log("  ✓ Lambda retornou HTTP 400 (como esperado)");
  console.log(`  ✓ Mensagem de erro: ${response.body.error}`);
}

// ============================================
// TESTE 4: Verificação de Persistência no DynamoDB
// ============================================

async function teste4_persistencia_dynamodb() {
  if (!API_GATEWAY_URL) {
    throw new Error(
      "API_GATEWAY_URL não configurada. Configure a variável de ambiente."
    );
  }

  console.log("📤 Enviando log e verificando persistência no DynamoDB...");

  // Gera e envia um log
  const log = MetroLogGenerator.generateScheduleChangeLog(false);
  const response = await httpPost(API_GATEWAY_URL, log);

  if (response.statusCode !== 201) {
    throw new Error(`Falha ao enviar log. Status: ${response.statusCode}`);
  }

  const logId = response.body.log_id;
  const timestamp = response.body.timestamp;

  console.log(`  ⏳ Aguardando 2 segundos para garantir persistência...`);
  await sleep(2000);

  // Busca no DynamoDB
  console.log(
    `  🔍 Buscando item no DynamoDB (log_id: ${logId}, timestamp: ${timestamp})...`
  );
  const item = await getDynamoItem(logId, timestamp);

  if (!item) {
    throw new Error("Item não encontrado no DynamoDB após inserção.");
  }

  // Valida estrutura do item
  if (
    !item.log_id ||
    !item.timestamp ||
    !item.log_data ||
    !item.has_anomalies
  ) {
    throw new Error("Item no DynamoDB não possui estrutura esperada.");
  }

  if (item.log_data.source !== log.source) {
    throw new Error(
      `Source não corresponde. Esperado: ${log.source}, encontrado: ${item.log_data.source}`
    );
  }

  if (item.log_data.event_type !== log.event_type) {
    throw new Error(
      `Event type não corresponde. Esperado: ${log.event_type}, encontrado: ${item.log_data.event_type}`
    );
  }

  if (item.has_anomalies.value !== false) {
    throw new Error(
      "has_anomalies.value deveria ser false para logs recém-inseridos."
    );
  }

  console.log("  ✓ Item encontrado no DynamoDB");
  console.log("  ✓ Estrutura do item está correta");
  console.log("  ✓ Campos normalizados correspondem ao payload original");
}

// ============================================
// TESTE 5: Features Derivadas (Delta Budget)
// ============================================

async function teste5_features_derivadas() {
  if (!API_GATEWAY_URL) {
    throw new Error(
      "API_GATEWAY_URL não configurada. Configure a variável de ambiente."
    );
  }

  console.log(
    "📤 Testando cálculo de features derivadas (delta_budget_percent)..."
  );

  // Gera um log com alteração de orçamento
  const log = MetroLogGenerator.generateBudgetChangeLog(false);
  const deltaExpected =
    ((log.payload.budget_new - log.payload.budget_old) /
      log.payload.budget_old) *
    100;

  const response = await httpPost(API_GATEWAY_URL, log);

  if (response.statusCode !== 201) {
    throw new Error(`Falha ao enviar log. Status: ${response.statusCode}`);
  }

  await sleep(2000);

  const item = await getDynamoItem(
    response.body.log_id,
    response.body.timestamp
  );

  if (!item) {
    throw new Error("Item não encontrado no DynamoDB.");
  }

  if (
    item.log_data.delta_budget_percent === undefined ||
    item.log_data.delta_budget_percent === null
  ) {
    throw new Error("Feature derivada delta_budget_percent não foi calculada.");
  }

  const deltaCalculated = item.log_data.delta_budget_percent;
  const tolerance = 0.01; // Tolerância de 0.01% para diferenças de arredondamento

  if (Math.abs(deltaCalculated - deltaExpected) > tolerance) {
    throw new Error(
      `Delta calculado (${deltaCalculated}) não corresponde ao esperado (${deltaExpected})`
    );
  }

  console.log(
    "  ✓ Feature derivada delta_budget_percent calculada corretamente"
  );
  console.log(
    `  ✓ Valor calculado: ${deltaCalculated.toFixed(
      2
    )}% (esperado: ${deltaExpected.toFixed(2)}%)`
  );
}

// ============================================
// TESTE 6: Operação Noturna (Horário Suspeito)
// ============================================

async function teste6_operacao_noturna() {
  if (!API_GATEWAY_URL) {
    throw new Error(
      "API_GATEWAY_URL não configurada. Configure a variável de ambiente."
    );
  }

  console.log("📤 Testando detecção de operação noturna (horário suspeito)...");

  // Gera um log em horário noturno
  const log = MetroLogGenerator.generateLog("night_budget");
  const logDate = new Date(log.timestamp);
  const hour = logDate.getHours();

  console.log(`  ⏰ Hora do log gerado: ${hour}h`);

  const response = await httpPost(API_GATEWAY_URL, log);

  if (response.statusCode !== 201) {
    throw new Error(`Falha ao enviar log. Status: ${response.statusCode}`);
  }

  await sleep(2000);

  const item = await getDynamoItem(
    response.body.log_id,
    response.body.timestamp
  );

  if (!item) {
    throw new Error("Item não encontrado no DynamoDB.");
  }

  if (item.log_data.is_night_operation === undefined) {
    throw new Error("Feature derivada is_night_operation não foi calculada.");
  }

  // Verifica se o cálculo está correto (00h-05h é noturno)
  const isNightExpected = hour >= 0 && hour < 5;

  if (item.log_data.is_night_operation !== isNightExpected) {
    throw new Error(
      `is_night_operation deveria ser ${isNightExpected} para hora ${hour}h, mas foi ${item.log_data.is_night_operation}`
    );
  }

  console.log("  ✓ Feature derivada is_night_operation calculada corretamente");
  console.log(
    `  ✓ Valor: ${item.log_data.is_night_operation} (esperado: ${isNightExpected})`
  );
}

// ============================================
// TESTE 7: Delete em Massa (Batch Size)
// ============================================

async function teste7_delete_massa() {
  if (!API_GATEWAY_URL) {
    throw new Error(
      "API_GATEWAY_URL não configurada. Configure a variável de ambiente."
    );
  }

  console.log("📤 Testando cálculo de batch_size para delete em massa...");

  // Gera um log de delete em massa
  const log = MetroLogGenerator.generateMassDeleteLog(true, "card");
  const batchSizeExpected = log.payload.deleted_count;

  console.log(`  🗑️  Itens deletados: ${batchSizeExpected}`);

  const response = await httpPost(API_GATEWAY_URL, log);

  if (response.statusCode !== 201) {
    throw new Error(`Falha ao enviar log. Status: ${response.statusCode}`);
  }

  await sleep(2000);

  const item = await getDynamoItem(
    response.body.log_id,
    response.body.timestamp
  );

  if (!item) {
    throw new Error("Item não encontrado no DynamoDB.");
  }

  if (item.log_data.batch_size === undefined) {
    throw new Error("Feature derivada batch_size não foi calculada.");
  }

  if (item.log_data.batch_size !== batchSizeExpected) {
    throw new Error(
      `batch_size deveria ser ${batchSizeExpected}, mas foi ${item.log_data.batch_size}`
    );
  }

  if (item.log_data.entity_type !== log.payload.entity_type) {
    throw new Error(
      `entity_type deveria ser ${log.payload.entity_type}, mas foi ${item.log_data.entity_type}`
    );
  }

  console.log("  ✓ Feature derivada batch_size calculada corretamente");
  console.log(`  ✓ Valor: ${item.log_data.batch_size}`);
  console.log(`  ✓ entity_type: ${item.log_data.entity_type}`);
}

// ============================================
// EXECUÇÃO DOS TESTES
// ============================================

async function runAllTests() {
  console.log("\n");
  console.log("╔".repeat(30));
  console.log("║" + " ".repeat(58) + "║");
  console.log(
    "║" + "TESTE INTEGRADO: GERADOR + LAMBDA + DYNAMODB".padStart(59) + "║"
  );
  console.log("║" + " ".repeat(58) + "║");
  console.log("╚".repeat(30));

  console.log("\n📋 CONFIGURAÇÕES:");
  console.log(
    `  • API Gateway URL: ${API_GATEWAY_URL || "❌ NÃO CONFIGURADA"}`
  );
  console.log(`  • DynamoDB Table: ${TABLE_NAME}`);
  console.log(`  • AWS Region: ${AWS_REGION}`);

  if (!API_GATEWAY_URL) {
    console.error("\n❌ ERRO: API_GATEWAY_URL não está configurada!");
    console.error("   Configure a variável de ambiente antes de executar:");
    console.error(
      '   export API_GATEWAY_URL="https://xxxxx.execute-api.region.amazonaws.com/logs"'
    );
    console.error("   ou");
    console.error(
      '   $env:API_GATEWAY_URL="https://xxxxx.execute-api.region.amazonaws.com/logs" (PowerShell)'
    );
    process.exit(1);
  }

  // Executa os testes
  await test("Validação do Gerador de Logs", teste1_validacao_gerador);
  await test(
    "Envio para Lambda (Caminho Feliz)",
    teste2_envio_lambda_caminho_feliz
  );
  await test("Validação de Schema (Payload Inválido)", teste3_validacao_schema);
  await test(
    "Verificação de Persistência no DynamoDB",
    teste4_persistencia_dynamodb
  );
  await test("Features Derivadas (Delta Budget)", teste5_features_derivadas);
  await test("Operação Noturna (Horário Suspeito)", teste6_operacao_noturna);
  await test("Delete em Massa (Batch Size)", teste7_delete_massa);

  // Resumo final
  console.log("\n");
  console.log("╔".repeat(30));
  console.log("║" + " ".repeat(58) + "║");
  console.log("║" + "RESUMO DOS TESTES".padStart(39) + "║");
  console.log("║" + " ".repeat(58) + "║");
  console.log("╚".repeat(30));
  console.log(`\n📊 Total de testes: ${testCount}`);
  console.log(`✅ Testes que passaram: ${passCount}`);
  console.log(`❌ Testes que falharam: ${failCount}`);

  if (failCount === 0) {
    console.log("\n🎉 TODOS OS TESTES PASSARAM!");
    process.exit(0);
  } else {
    console.log("\n⚠️  ALGUNS TESTES FALHARAM. Revise os erros acima.");
    process.exit(1);
  }
}

// Executa os testes
runAllTests().catch((error) => {
  console.error("\n❌ ERRO FATAL:", error);
  process.exit(1);
});
