import json
import os
import uuid
import time
from datetime import datetime
import boto3
from botocore.exceptions import ClientError

# Inicializa cliente DynamoDB
# Ajuste a região conforme necessário (deve corresponder à região da tabela)
DYNAMODB_REGION = os.environ.get('DYNAMODB_REGION', 'us-east-1')
dynamodb = boto3.resource('dynamodb', region_name=DYNAMODB_REGION)

def handler(event, context):
    """
    Lambda handler para ingestão de logs centralizados.
    Recebe eventos via API Gateway HTTP API v2 e armazena no DynamoDB LogHub.
    """
    print(f"Evento recebido: {json.dumps(event)}")
    print(f"Context: {context}")
    
    try:
        # Obtém nome da tabela do ambiente
        table_name = os.environ.get('LOG_HUB_TABLE_NAME', 'LogHub')
        print(f"Tabela: {table_name}")
        table = dynamodb.Table(table_name)
        
        # Parse do body (API Gateway HTTP API v2 envia como string)
        body_str = event.get('body', '{}')
        if isinstance(body_str, str):
            try:
                body = json.loads(body_str) if body_str else {}
            except json.JSONDecodeError as e:
                print(f"Erro ao fazer parse do JSON: {e}")
                body = {}
        else:
            body = body_str if body_str else {}
        
        print(f"Body parseado: {json.dumps(body)}")
        
        # Gera ID único e timestamp
        request_id = str(uuid.uuid4())
        timestamp = int(time.time() * 1000)  # Timestamp em milissegundos
        iso_timestamp = datetime.utcnow().isoformat() + 'Z'
        
        # Extrai informações do contexto da requisição (API Gateway HTTP API v2)
        request_context = event.get('requestContext', {})
        http_context = request_context.get('http', {})
        source_ip = http_context.get('sourceIp') or request_context.get('identity', {}).get('sourceIp') or 'unknown'
        
        # Monta item para DynamoDB
        log_item = {
            'request_id': request_id,
            'timestamp': timestamp,
            'iso_timestamp': iso_timestamp,
            'source_ip': source_ip,
            'event_data': body,
            'status': 'INGESTED',
            'ttl': int(time.time()) + (30 * 24 * 60 * 60)  # TTL de 30 dias
        }
        
        # Salva no DynamoDB
        table.put_item(Item=log_item)
        
        print(f"Log ingerido com sucesso. Request ID: {request_id}")
        
        # Retorna resposta de sucesso
        return {
            'statusCode': 200,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'message': 'Log ingerido com sucesso',
                'request_id': request_id,
                'timestamp': iso_timestamp,
                'status': 'INGESTED'
            })
        }
        
    except json.JSONDecodeError as e:
        print(f"Erro ao fazer parse do JSON: {str(e)}")
        return {
            'statusCode': 400,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': 'Formato JSON inválido',
                'message': str(e)
            })
        }
        
    except ClientError as e:
        print(f"Erro do DynamoDB: {str(e)}")
        return {
            'statusCode': 500,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': 'Erro ao salvar log no DynamoDB',
                'message': str(e)
            })
        }
        
    except Exception as e:
        print(f"Erro inesperado: {str(e)}")
        return {
            'statusCode': 500,
            'headers': {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            'body': json.dumps({
                'error': 'Erro interno do servidor',
                'message': str(e)
            })
        }

