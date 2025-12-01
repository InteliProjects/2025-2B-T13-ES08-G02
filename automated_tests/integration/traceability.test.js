/**
 * Teste Automatizado de RNF - Rastreabilidade
 * Executa um ciclo completo: Envia Log para API -> Verifica Persistência no DynamoDB
 */

const axios = require('axios');
const { DynamoDBClient, GetItemCommand } = require("@aws-sdk/client-dynamodb");

// Configurações vindas do ambiente (GitHub Actions ou .env local)
const API_URL = process.env.API_BASE_URL + "/logs"; // Ajuste a rota se necessário
const TABLE_NAME = "logs_pmo_metro";
const REGION = process.env.AWS_REGION || "us-east-1"; // Ajuste sua região

// Cliente DynamoDB (V3)
const dbClient = new DynamoDBClient({ region: REGION });

async function runTest() {
    console.log(" [START] Iniciando Teste de Rastreabilidade...");

    // 1. PREPARAÇÃO: Payload válido conforme lambda_receive_data.js
    const testPayload = {
        source: "sharepoint", // Deve ser 'miro' ou 'sharepoint'
        event_type: "test_automation_rnf",
        timestamp: new Date().toISOString(),
        payload: {
            user: "github_bot",
            action: "validate_traceability",
            detail: "Teste automatizado via GitHub Actions"
        }
    };

    let logId = null;
    let timestampGerado = null;

    try {
        // 2. AÇÃO: Enviar para API Gateway
        console.log(` Enviando POST para: ${API_URL}`);
        const response = await axios.post(API_URL, testPayload);

        if (response.status !== 201) {
            throw new Error(`Falha na API: Status ${response.status}`);
        }

        logId = response.data.log_id;
        timestampGerado = response.data.timestamp;
        console.log(`✅ [API] Sucesso! Log ID gerado: ${logId}`);

    } catch (error) {
        console.error("❌ [ERRO API]", error.message);
        process.exit(1);
    }

    // Aguarda consistência eventual do DynamoDB (1s)
    await new Promise(r => setTimeout(r, 1000));

    try {
        // 3. VERIFICAÇÃO: Buscar no DynamoDB
        console.log(`🔍 Verificando persistência no DynamoDB (Tabela: ${TABLE_NAME})...`);
        
        const command = new GetItemCommand({
            TableName: TABLE_NAME,
            Key: {
                log_id: { S: logId },
                timestamp: { S: timestampGerado }
            }
        });

        const { Item } = await dbClient.send(command);

        if (!Item) {
            throw new Error("Log NÃO encontrado no banco de dados!");
        }

        // 4. ASSERÇÃO: Validar integridade dos dados
        const sourceGravado = Item.log_data.M.source.S;
        const statusAnomalia = Item.has_anomalies.M.explanation.S;

        if (sourceGravado !== "sharepoint") throw new Error("Divergência no campo 'source'");
        if (statusAnomalia !== "Não processado") throw new Error("Status inicial incorreto");

        console.log("✅ [DYNAMODB] Log encontrado e íntegro!");
        console.log("🏆 [RESULTADO] RNF de Rastreabilidade: APROVADO");

    } catch (error) {
        console.error("❌ [ERRO ASSERT]", error.message);
        process.exit(1);
    }
}

runTest();