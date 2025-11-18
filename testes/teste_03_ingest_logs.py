#!/usr/bin/env python3
"""
Teste 3: Log Centralizado - Ingestão de Logs
Testa a funcionalidade de ingestão de logs centralizados via API Gateway.
"""

import json
import os
import requests
import sys
import time
from datetime import datetime
import boto3
from botocore.exceptions import ClientError

# Configurações
# Ajuste estas variáveis conforme seu ambiente
API_ENDPOINT = None  # Será preenchido via argumento ou variável de ambiente
AWS_REGION = os.environ.get('AWS_REGION', 'us-east-1')
TABLE_NAME = os.environ.get('LOG_HUB_TABLE_NAME', 'LogHub')

def test_ingest_log(api_endpoint):
    """
    Testa a ingestão de um log via API Gateway.
    
    Args:
        api_endpoint: URL base do API Gateway
        
    Returns:
        dict: Resultado do teste contendo request_id e status
    """
    url = f"{api_endpoint}/events"
    
    # Payload de teste
    test_event = {
        "event_type": "test",
        "message": "Teste de ingestão de log centralizado",
        "severity": "INFO",
        "source": "teste_03_ingest_logs",
        "metadata": {
            "test_id": "teste_03",
            "timestamp": datetime.utcnow().isoformat(),
            "environment": "test"
        }
    }
    
    print(f"\n{'='*60}")
    print("TESTE 3: Log Centralizado - Ingestão de Logs")
    print(f"{'='*60}")
    print(f"\n📡 Enviando requisição para: {url}")
    print(f"📦 Payload: {json.dumps(test_event, indent=2, ensure_ascii=False)}")
    
    try:
        # Envia requisição POST
        response = requests.post(
            url,
            json=test_event,
            headers={"Content-Type": "application/json"},
            timeout=30
        )
        
        print(f"\n📥 Status Code: {response.status_code}")
        print(f"📄 Response Headers: {dict(response.headers)}")
        
        # Verifica resposta
        if response.status_code == 200:
            response_data = response.json()
            print(f"✅ Resposta recebida: {json.dumps(response_data, indent=2, ensure_ascii=False)}")
            
            request_id = response_data.get("request_id")
            if request_id:
                print(f"\n✅ Teste de ingestão bem-sucedido!")
                print(f"🆔 Request ID: {request_id}")
                return {
                    "success": True,
                    "request_id": request_id,
                    "response": response_data,
                    "status_code": response.status_code
                }
            else:
                print(f"❌ Request ID não encontrado na resposta")
                return {
                    "success": False,
                    "error": "Request ID não encontrado na resposta",
                    "response": response_data
                }
        else:
            print(f"❌ Erro na requisição: {response.status_code}")
            print(f"📄 Response: {response.text}")
            return {
                "success": False,
                "error": f"Status code {response.status_code}",
                "response": response.text
            }
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Erro na requisição: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def verify_dynamodb_item(request_id, table_name=TABLE_NAME, region=AWS_REGION):
    """
    Verifica se o item foi gravado corretamente no DynamoDB.
    
    Args:
        request_id: ID da requisição retornado pela API
        table_name: Nome da tabela DynamoDB
        region: Região AWS
        
    Returns:
        dict: Resultado da verificação
    """
    print(f"\n{'='*60}")
    print("VERIFICAÇÃO: Consulta no DynamoDB")
    print(f"{'='*60}")
    
    try:
        dynamodb = boto3.resource('dynamodb', region_name=region)
        table = dynamodb.Table(table_name)
        
        print(f"\n🔍 Consultando tabela: {table_name}")
        print(f"🆔 Request ID: {request_id}")
        
        # Aguarda um pouco para garantir que o item foi gravado
        time.sleep(2)
        
        # Consulta o item (precisa de request_id e timestamp)
        # Primeiro, vamos fazer um scan para encontrar o item
        response = table.scan(
            FilterExpression='request_id = :rid',
            ExpressionAttributeValues={
                ':rid': request_id
            }
        )
        
        if 'Items' in response and len(response['Items']) > 0:
            item = response['Items'][0]
            print(f"\n✅ Item encontrado no DynamoDB!")
            print(f"📦 Dados do item:")
            print(json.dumps(item, indent=2, default=str, ensure_ascii=False))
            
            # Validações
            validations = {
                "request_id_present": item.get('request_id') == request_id,
                "timestamp_present": 'timestamp' in item,
                "event_data_present": 'event_data' in item,
                "status_correct": item.get('status') == 'INGESTED'
            }
            
            print(f"\n📊 Validações:")
            for key, value in validations.items():
                status = "✅" if value else "❌"
                print(f"  {status} {key}: {value}")
            
            all_valid = all(validations.values())
            
            return {
                "success": all_valid,
                "item": item,
                "validations": validations
            }
        else:
            print(f"❌ Item não encontrado no DynamoDB")
            return {
                "success": False,
                "error": "Item não encontrado"
            }
            
    except ClientError as e:
        print(f"❌ Erro ao consultar DynamoDB: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }
    except Exception as e:
        print(f"❌ Erro inesperado: {str(e)}")
        return {
            "success": False,
            "error": str(e)
        }

def main():
    """Função principal do teste."""
    # Obtém endpoint da API
    if len(sys.argv) > 1:
        api_endpoint = sys.argv[1].rstrip('/')
    else:
        api_endpoint = os.environ.get('API_ENDPOINT')
        if not api_endpoint:
            print("❌ Erro: Endpoint da API não fornecido")
            print("Uso: python teste_03_ingest_logs.py <API_ENDPOINT>")
            print("Ou defina a variável de ambiente API_ENDPOINT")
            sys.exit(1)
    
    # Executa teste de ingestão
    ingest_result = test_ingest_log(api_endpoint)
    
    if not ingest_result.get("success"):
        print(f"\n❌ Teste de ingestão falhou: {ingest_result.get('error')}")
        sys.exit(1)
    
    request_id = ingest_result.get("request_id")
    
    # Verifica no DynamoDB
    db_result = verify_dynamodb_item(request_id)
    
    # Resultado final
    print(f"\n{'='*60}")
    print("RESULTADO FINAL")
    print(f"{'='*60}")
    
    if ingest_result.get("success") and db_result.get("success"):
        print(f"\n✅ TESTE 3 CONCLUÍDO COM SUCESSO!")
        print(f"🆔 Request ID: {request_id}")
        print(f"📊 Ingestão: ✅")
        print(f"📊 DynamoDB: ✅")
        sys.exit(0)
    else:
        print(f"\n❌ TESTE 3 FALHOU")
        if not ingest_result.get("success"):
            print(f"❌ Ingestão: {ingest_result.get('error')}")
        if not db_result.get("success"):
            print(f"❌ DynamoDB: {db_result.get('error')}")
        sys.exit(1)

if __name__ == "__main__":
    import os
    main()

