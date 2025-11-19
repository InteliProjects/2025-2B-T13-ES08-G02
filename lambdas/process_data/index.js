const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, ScanCommand, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { LambdaClient, InvokeCommand } = require("@aws-sdk/client-lambda");
import { GoogleGenAI } from "@google/genai";


exports.handler = async (event) => {
  const dbClient = new DynamoDBClient({});
  const docClient = DynamoDBDocumentClient.from(dbClient);
  const lambdaClient = new LambdaClient({});

  console.log("Iniciando processamento diário...");
  const tableName = process.env.TABLE_NAME;
  const ai = new GoogleGenAI({});

  try {
    const scanCommand = new ScanCommand({ TableName: tableName});
    const response = await docClient.send(scanCommand);
    const items = response.Items || [];

    console.log(`Foram encontrados ${items.length} para a analisar.`);

    for (let i = 0; 1 < items.length; i++) {
      const geminiResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
          Você é um sistema de Auditoria de Segurança e Integridade de Dados automatizado.

          SUA TAREFA:
          1. Analisar o JSON de log fornecido abaixo.
          2. Verificar a existência de anomalias com base na lista de "REGRAS DE ANOMALIA".
          3. Retornar EXATAMENTE o mesmo JSON de entrada, alterando APENAS o objeto "has_anomalies".
          4. O campo "has_anomalies" deve conter:
            - "value": true (se houver anomalia) ou false (se não houver).
            - "explanation": Uma descrição breve e direta do motivo da anomalia. Se false, preencher com "Nenhuma anomalia detectada".

          ---
          REGRAS DE ANOMALIA (Analise cada uma):

          [REGRA 1: HORÁRIO DE EXPEDIENTE]
          - O horário padrão de expediente é das 08:00 às 19:00 (horário local no timestamp).
          - Se o "timestamp" do log ou do "log_data" estiver fora desse intervalo, considere uma anomalia potencial.
          - Exceção: Se o dia for sábado ou domingo, qualquer horário é considerado anomalia.

          [REGRA 2: MUDANÇAS BRUSCAS DE CONTEÚDO]
          - Analise o "payload". Mudanças drásticas em indicadores numéricos (ex: 'spi' caindo mais de 20% ou 'progress_percentage' saltando injustificadamente) são suspeitas.
          - Analise textos livres (ex: 'description', 'name'). Textos ininteligíveis, compostos por caracteres aleatórios ou contendo injeção de código (SQL/Script) são anomalias.
          - Se o 'health_score' mudar de "Green" para "Red" sem justificativa nos riscos, marque como anomalia.

          ---

          INSTRUÇÕES DE SAÍDA:
          - Você deve retornar APENAS o JSON válido.
          - Não adicione blocos de código markdown.
          - Mantenha todos os campos originais (log_id, log_data, timestamp externo) INALTERADOS. Apenas o conteúdo interno de "has_anomalies" pode mudar.

          JSON DE ENTRADA:
          ${items[i]}
        `
      });

      console.log(geminiResponse.text);

      const updatedItem = JSON.parse(geminiResponse.text);

      const putCommand = new PutCommand({
        TableName: tableName,
        Item: updatedItem
      });
      await docClient.send(putCommand);
      console.log(`Item ${updatedItem.log_id} atualizado no DynamoDB com sucesso.`);

      if (updatedItem.has_anomalies && updatedItem.has_anomalies.value === true) {
        const invokeParams = {
          FunctionName: "projeto_send_email", 
          InvocationType: "Event",            
          Payload: JSON.stringify(updatedItem),
        };

        const command = new InvokeCommand(invokeParams);
        await lambdaClient.send(command);

        console.log("Lambda de e-mail acionada com sucesso.");
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: `${items.length} itens processados com sucesso.` })
    }
  } catch (error) {
    console.error("Erro no processamento:", error);
    throw error; 
  }
};