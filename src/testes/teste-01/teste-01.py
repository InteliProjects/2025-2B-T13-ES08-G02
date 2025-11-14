import pytest
import requests
import boto3
import json
import os
from decimal import Decimal

# --- Configurações ---
# Substitua pela URL do seu API Gateway implantado

API_URL = "https://bn7rajrb9a.execute-api.us-east-2.amazonaws.com/default/ingest_logs_lambda"
TABLE_NAME = "logs_pmo_metro"
REGION = "us-east-2"

# Cliente DynamoDB para verificação
dynamodb = boto3.resource('dynamodb', region_name=REGION)
table = dynamodb.Table(TABLE_NAME)

def test_t01_integridade_caminho_feliz():
    """
    Cenário T01: Envia payload válido e verifica persistência no banco.
    """
    payload = {
        "source": "test_miro",
        "project_id": "TEST-001",
        "timestamp": "2025-10-20T10:00:00Z",
        "payload": {
            "description": "Teste automatizado TDD",
            "value": 100
        }
    }

    # 1. Execução (Act)
    response = requests.post(API_URL, json=payload)

    # 2. Verificação da API (Assert API)
    assert response.status_code == 201, f"API falhou: {response.text}"
    data = response.json()
    assert "log_id" in data
    log_id = data["log_id"]

    # 3. Verificação do Banco de Dados (Assert DB)
    # Busca o item salvo no DynamoDB para garantir integridade
    db_response = table.get_item(Key={'log_id': log_id})
    assert 'Item' in db_response, "Item não encontrado no DynamoDB"
    
    item = db_response['Item']
    assert item['log_data']['project_id'] == "TEST-001"
    assert item['has_anomalies']['value'] is False
    print(f"\n[SUCESSO] Log {log_id} verificado no DynamoDB.")

def test_t02_validacao_schema():
    """
    Cenário T02: Envia payload incompleto e espera erro 400.
    """
    payload_invalido = {
        "source": "test_sharepoint"
        # Falta o campo 'payload'
    }

    response = requests.post(API_URL, json=payload_invalido)
    
    assert response.status_code == 400
    assert "error" in response.json()
    print("\n[SUCESSO] API rejeitou payload inválido corretamente.")

def test_t03_tipagem_numerica():
    """
    Cenário T03: Envia floats para testar conversão Decimal.
    """
    payload_float = {
        "source": "test_sharepoint",
        "payload": {
            "spi": 0.85,  # Float
            "progress": 45.5 # Float
        }
    }

    response = requests.post(API_URL, json=payload_float)
    assert response.status_code == 201
    print("\n[SUCESSO] API aceitou tipos float (convertidos para Decimal).")