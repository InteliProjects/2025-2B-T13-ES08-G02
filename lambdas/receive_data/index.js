const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  console.log("Evento Recebido:", JSON.stringify(event));

  try {
    // Se vier do API Gateway, o corpo vem como string em 'body'
    // Se testar direto no console, pode vir já como objeto
    const body = typeof event.body === 'string' ? JSON.parse(event.body) : event;

    const tableName = process.env.TABLE_NAME;
    const id = crypto.randomUUID(); // Gera um ID único
    const timestamp = Date.now();

    const item = {
      id: id,
      timestamp: timestamp,
      dados_originais: body, // Salva o JSON que veio do front
      status: "PENDENTE"
    };

    const command = new PutCommand({
      TableName: tableName,
      Item: item,
    });

    await docClient.send(command);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Dados salvos com sucesso!", id: id }),
    };

  } catch (error) {
    console.error("Erro ao salvar:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Erro interno ao salvar dados." }),
    };
  }
};