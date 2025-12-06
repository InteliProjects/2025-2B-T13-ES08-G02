/**
 * TESTE DE RASTREABILIDADE (RNF) - BATCH STRESS TEST
 * * Este script valida se a arquitetura suporta carga e se mantém a integridade dos dados.
 * Fluxo: Gera 50 logs -> Envia para API -> Audita persistência no DynamoDB.
 */

const axios = require('axios');
const { DynamoDBClient, GetItemCommand } = require("@aws-sdk/client-dynamodb");

// Importa o gerador de logs.
// IMPORTANTE: Certifique-se de que o arquivo generator.js está na pasta tests/lib/
const MetroLogGenerator = require('../lib/generator'); 

// ================= CONFIGURAÇÕES =================
const API_URL = process.env.API_BASE_URL ? `${process.env.API_BASE_URL}/logs` : null;
const TABLE_NAME = "logs_pmo_metro";
const REGION = process.env.AWS_REGION || "us-east-2";
const BATCH_SIZE = 50; // Quantidade de logs para o teste de carga
// =================================================

// Inicializa o cliente DynamoDB (vai pegar as credenciais do ambiente automaticamente)
const dbClient = new DynamoDBClient({ region: REGION });

async function runStressTest() {
    console.log("\n🛠️  [DEBUG] INICIANDO CONFIGURAÇÃO DO AMBIENTE:");
    console.log(`   - API URL: ${API_URL}`);
    console.log(`   - Região:  ${REGION}`);
    console.log(`   - Tabela:  ${TABLE_NAME}`);
    
    // Verificação de Segurança
    if (!API_URL) {
        console.error("❌ ERRO FATAL: A variável de ambiente API_BASE_URL não está definida.");
        process.exit(1);
    }

    console.log(`\n🚀 [START] Iniciando Teste de Estresse de Rastreabilidade (Lote: ${BATCH_SIZE})...`);
    
    const logsToSend = [];
    const startTime = Date.now();

    // 1. GERAÇÃO DE CARGA (Usando o gerador aleatório do Metrô)
    for (let i = 0; i < BATCH_SIZE; i++) {
        logsToSend.push(MetroLogGenerator.generateLog("random"));
    }

    console.log(`⚡ Disparando ${BATCH_SIZE} requisições simultâneas para a API Gateway...`);

    // 2. ENVIO PARALELO (Estressa a API Gateway e a Lambda)
    const requests = logsToSend.map(log => 
        axios.post(API_URL, log)
            .then(res => {
                // --- DETECTOR DE DRIFT (CÓDIGO DESATUALIZADO) ---
                // Se a Lambda retornar 'id' em vez de 'log_id', sabemos que é o código velho.
                if (!res.data.log_id && res.data.id) {
                    console.log("⚠️  ALERTA CRÍTICO: A Lambda retornou 'id' mas esperávamos 'log_id'. Faça o deploy do código novo!");
                }
                
                return { 
                    success: true, 
                    id: res.data.log_id || res.data.id, // Tenta usar o que vier para não quebrar totalmente
                    timestamp: res.data.timestamp,
                    original_source: log.source 
                };
            })
            .catch(err => {
                // Tratamento de erro detalhado para Axios
                const status = err.response ? err.response.status : 'SEM_RESPOSTA';
                const data = err.response ? JSON.stringify(err.response.data) : err.message;
                return { success: false, error: `[${status}] ${data}` };
            })
    );

    // Aguarda todas as requisições voltarem (Sucesso ou Erro)
    const results = await Promise.all(requests);
    const successCount = results.filter(r => r.success).length;
    const errors = results.filter(r => !r.success);
    const apiDuration = Date.now() - startTime;

    console.log(`📡 Chamadas de API concluídas em ${apiDuration}ms.`);
    console.log(`   - Sucessos: ${successCount}`);
    console.log(`   - Falhas:   ${errors.length}`);

    if (errors.length > 0) {
        console.error("❌ Exemplos de erro na API:", errors.slice(0, 3));
    }

    if (successCount === 0) {
        console.error("❌ FALHA TOTAL NA API: Nenhuma requisição passou. Verifique a URL ou o código da Lambda.");
        process.exit(1);
    }

    // Aguarda propagação (Consistência Eventual do DynamoDB)
    console.log("\n⏳ Aguardando 2 segundos para consistência de escrita no DynamoDB...");
    await new Promise(r => setTimeout(r, 2000));

    // 3. VERIFICAÇÃO DE RASTREABILIDADE (AUDITORIA NO BANCO)
    console.log("🔍 Auditando persistência no DynamoDB (Verificando se os itens existem)...");
    
    let persistedCount = 0;

    // Verificação item a item
    const verifyPromises = results
        .filter(r => r.success && r.id) // Só verifica os que tiveram ID retornado
        .map(async (reqResult) => {
            const command = new GetItemCommand({
                TableName: TABLE_NAME,
                Key: {
                    log_id: { S: reqResult.id },
                    timestamp: { S: reqResult.timestamp }
                }
            });

            try {
                const { Item } = await dbClient.send(command);
                if (Item) {
                    // Validação de Integridade: O dado gravado é o mesmo que enviamos?
                    // Verifica se o campo 'source' bate
                    if (Item.log_data && Item.log_data.M && Item.log_data.M.source.S === reqResult.original_source) {
                        return true;
                    }
                }
                return false;
            } catch (e) {
                // Se der erro de acesso, provavelmente é credencial
                if (e.name === 'UnrecognizedClientException' || e.name === 'AccessDeniedException') {
                    console.error("❌ ERRO DE CREDENCIAL AWS: O script não tem permissão para ler o DynamoDB.");
                    console.error("   Certifique-se de exportar AWS_ACCESS_KEY_ID e AWS_SECRET_ACCESS_KEY.");
                    process.exit(1); 
                }
                return false;
            }
        });

    const verifyResults = await Promise.all(verifyPromises);
    persistedCount = verifyResults.filter(Boolean).length;

    // 4. CÁLCULO DE MÉTRICAS E RELATÓRIO
    const traceabilityRate = (persistedCount / BATCH_SIZE) * 100;
    const totalDuration = Date.now() - startTime;
    const avgLatency = Math.round(apiDuration / BATCH_SIZE);

    console.log("\n==================================================");
    console.log("📊 RELATÓRIO DE PERFORMANCE E RASTREABILIDADE");
    console.log("==================================================");
    console.log(`🎯 Logs Enviados:       ${BATCH_SIZE}`);
    console.log(`✅ Aceitos pela API:    ${successCount}`);
    console.log(`💾 Persistidos no DB:   ${persistedCount}`);
    console.log(`📈 Taxa de Rastreabilidade: ${traceabilityRate.toFixed(2)}%`);
    console.log(`⏱️ Tempo Total (E2E):   ${totalDuration}ms`);
    console.log(`⚡ Latência Média/Req:  ${avgLatency}ms`);
    console.log("==================================================\n");

    // CRITÉRIOS DE ACEITE
    if (traceabilityRate < 100) {
        console.error("❌ FALHA: Perda de dados detectada! Nem todos os logs enviados foram encontrados no banco.");
        process.exit(1);
    } else {
        console.log("🏆 SUCESSO: RNF de Rastreabilidade validado sob estresse. Todos os logs foram auditados.");
    }
}

// Tratamento de erro global para não quebrar o teste silenciosamente
runStressTest().catch(err => {
    console.error("❌ ERRO NÃO TRATADO:", err);
    process.exit(1);
});