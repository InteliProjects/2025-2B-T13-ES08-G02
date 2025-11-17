const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, ScanCommand } = require("@aws-sdk/lib-dynamodb");
const { LambdaClient, InvokeCommand } = require("@aws-sdk/client-lambda");

const dbClient = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(dbClient);
const lambdaClient = new LambdaClient({});

exports.handler = async (event) => {
  console.log("Iniciando processamento diário...");
  const tableName = process.env.TABLE_NAME;

  try {
    // 1. Ler os itens do DynamoDB (Simulação simples: pega tudo)
    const scanCommand = new ScanCommand({ TableName: tableName });
    const response = await docClient.send(scanCommand);
    const items = response.Items || [];

    console.log(`Encontrados ${items.length} logs para analisar.`);

    // 2. MOCK: Fingir que o Gemini analisou
    // Lógica fake: Se tiver mais de 0 itens, diz que achou anomalia
    const temAnomalia = items.length > 0;
    const relatorioMock = temAnomalia 
      ? `ALERTA: Encontramos ${items.length} registros suspeitos hoje.` 
      : "Tudo normal. Nenhuma alteração detectada.";

    // 3. Chamar a Lambda de Email
    const payloadEmail = {
      assunto: temAnomalia ? "🚨 Relatório Diário: Anomalias Detectadas" : "✅ Relatório Diário: Tudo OK",
      mensagem: relatorioMock,
      destinatario: "pmo@empresa.com"
    };

    const invokeParams = {
      FunctionName: "projeto_send_email", // Nome definido no Terraform
      InvocationType: "Event",            // Event = Assíncrono (fire and forget)
      Payload: JSON.stringify(payloadEmail),
    };

    const command = new InvokeCommand(invokeParams);
    await lambdaClient.send(command);

    console.log("Lambda de email acionada com sucesso.");

    return { status: "Processamento concluído", anomaliaDetectada: temAnomalia };

  } catch (error) {
    console.error("Erro no processamento:", error);
    throw error; // Faz a lambda falhar no CloudWatch para você ver
  }
};