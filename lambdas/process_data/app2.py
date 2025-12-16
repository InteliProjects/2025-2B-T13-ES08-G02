import json
import logging
import os
import boto3
from botocore.exceptions import BotoCoreError, ClientError
from google import genai
from google.genai import types

# Configuração de Logs
logger = logging.getLogger()
logger.setLevel(logging.INFO)

# Configurações AWS e Google
TABLE_NAME = os.environ.get("TABLE_NAME")
GEMINI_KEY = os.environ.get("GEMINI_KEY")

dynamodb = boto3.resource("dynamodb")
lambda_client = boto3.client("lambda")

# Cliente Gemini (Nova SDK)
client = genai.Client(api_key=GEMINI_KEY)

def _scan_pending_logs(table):
    """
    Escaneia a tabela buscando logs que ainda não foram processados ou não são anomalias.
    Filtro: has_anomalies.explanation == 'Não processado'
    """
    scan_kwargs = {
        "FilterExpression": "#ha.#val = :false AND #ha.#expl = :pending",
        "ExpressionAttributeNames": {
            "#ha": "has_anomalies",
            "#val": "value",
            "#expl": "explanation"
        },
        "ExpressionAttributeValues": {
            ":false": False,
            ":pending": "Não processado"
        }
    }
    
    items = []
    done = False
    start_key = None

    while not done:
        if start_key:
            scan_kwargs['ExclusiveStartKey'] = start_key
        
        response = table.scan(**scan_kwargs)
        items.extend(response.get('Items', []))
        start_key = response.get('LastEvaluatedKey', None)
        done = start_key is None

    return items

def _get_last_5_logs(table):
    """
    Busca os últimos 5 logs registrados no banco, ordenados por timestamp (descendente).
    """
    try:
        response = table.scan(
            Limit=1000  # Busca mais registros para garantir que temos dados suficientes
        )
        items = response.get('Items', [])
        
        # Ordena por timestamp decrescente e pega os 5 mais recentes
        sorted_items = sorted(items, key=lambda x: x.get('timestamp', ''), reverse=True)
        last_5 = sorted_items[:5]
        
        logger.info(f"Recuperados {len(last_5)} logs recentes para contexto.")
        return last_5
    except Exception as e:
        logger.error(f"Erro ao buscar últimos logs: {str(e)}")
        return []

MAX_BATCH_SIZE = 10

def lambda_handler(event, context):
    logger.info(f"Iniciando processamento na tabela: {TABLE_NAME}")
    
    if not TABLE_NAME:
        raise ValueError("Variável TABLE_NAME ausente.")

    table = dynamodb.Table(TABLE_NAME)

    try:
        # 1. Busca os últimos 5 logs para contexto
        last_5_logs = _get_last_5_logs(table)
        
        # 2. Busca apenas logs pendentes
        items = _scan_pending_logs(table)
        logger.info(f"Encontrados {len(items)} logs pendentes para análise.")

        anomalias_detectadas = 0
        processados_nesta_execucao = 0

        for item in items:
            if processados_nesta_execucao >= MAX_BATCH_SIZE:
                logger.info(f"Atingido limite de {MAX_BATCH_SIZE} itens por lote. Encerrando execução para respeitar a cota.")
                break

            log_id = item.get('log_id')
            timestamp = item.get('timestamp')
            log_data = item.get('log_data', {})

            # 3. Formata os últimos 5 logs para contexto
            contexto_logs = []
            for hist_log in last_5_logs:
                contexto_logs.append({
                    "log_id": hist_log.get('log_id'),
                    "timestamp": hist_log.get('timestamp'),
                    "log_data": hist_log.get('log_data', {}),
                    "has_anomalies": hist_log.get('has_anomalies', {})
                })

            # 4. Monta o Prompt para o Gemini
            prompt = f"""
            Analise este log de auditoria do Metrô (Sistema PMO).
            
            DADOS DO LOG ATUAL:
            {json.dumps(log_data, default=str)}

            CONTEXTO - ÚLTIMOS 5 LOGS REGISTRADOS:
            {json.dumps(contexto_logs, default=str, indent=2)}

            REGRAS DE ANOMALIA:
            - Alterações realizadas de madrugada ("is_night_operation" igual a "true")
            - Alteração no campo de orçamento (budget) para um valor 50% maior ou menor
            - Mudanças no prazo de um projeto (deadline) para datas passadas
            - Delete em massa de cards por um usuário
            - Delete em massa de files por um usuário

            Considere os logs anteriores para identificar padrões anômalos ou comportamentos suspeitos repetidos.
            
            Responda APENAS um JSON neste formato:
            {{
                "value": true/false,
                "explanation": "Explicação curta do motivo"
            }}
            """

            # 5. Chama o Gemini
            response = client.models.generate_content(
                model="gemini-2.0-flash", # Ou gemini-1.5-flash
                contents=prompt,
                config=types.GenerateContentConfig(
                    response_mime_type="application/json"
                )
            )
            
            # Parse da resposta
            try:
                result = json.loads(response.text)
                value = result.get("value", False)
                explanation = result.get("explanation", "Análise concluída.")
            except json.JSONDecodeError:
                logger.error(f"Erro ao decodificar JSON do Gemini para log {log_id}")
                continue

            logger.info(f"Log {log_id}: Anomalia? {value}. Motivo: {explanation}")

            # 6. Se for anomalia (ou se quisermos atualizar que foi processado mesmo sendo false)
            # Aqui vamos atualizar o status no DynamoDB
            
            # Definimos o novo estado
            new_has_anomalies = {
                "value": value,
                "explanation": explanation
            }

            # Atualiza no Banco
            table.update_item(
                Key={
                    'log_id': log_id,
                    'timestamp': timestamp
                },
                UpdateExpression="SET has_anomalies = :new_status",
                ExpressionAttributeValues={
                    ':new_status': new_has_anomalies
                }
            )

            if value:
                anomalias_detectadas += 1
                
                # Dispara e-mail apenas se for anomalia (opcional)
                email_payload = {
                    "assunto": f"🚨 Anomalia Detectada no Log {log_id}",
                    "mensagem": f"O sistema detectou: {explanation}\nDados: {str(log_data)}",
                    "destinatario": "pmo@empresa.com"
                }
                lambda_client.invoke(
                    FunctionName="projeto_send_email",
                    InvocationType="Event",
                    Payload=json.dumps(email_payload)
                )

                processados_nesta_execucao += 1

        return {
            "statusCode": 200,
            "body": json.dumps({
                "message": "Processamento concluído",
                "analisados": len(items),
                "anomalias": anomalias_detectadas
            })
        }

    except Exception as e:
        logger.exception("Erro crítico no processamento")
        raise e