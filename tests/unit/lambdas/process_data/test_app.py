import pytest
import boto3
import json
import os
from decimal import Decimal
from moto import mock_aws
from unittest.mock import Mock, patch, MagicMock

# --- Configurações ---
TABLE_NAME = "logs_pmo_metro"
REGION = "us-east-2"

os.environ['TABLE_NAME'] = TABLE_NAME
os.environ['GEMINI_KEY'] = 'fake-key'


# Import da função Lambda
import sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '../../../../lambdas/process_data'))
from app import lambda_handler, _scan_pending_logs

@pytest.fixture
def mock_dynamodb():
    """
    Fixture para simular DynamoDB com moto
    """
    with mock_aws():
        dynamodb = boto3.resource('dynamodb', region_name=REGION)
        
        # Cria tabela de teste
        table = dynamodb.create_table(
            TableName=TABLE_NAME,
            KeySchema=[
                {'AttributeName': 'log_id', 'KeyType': 'HASH'},
                {'AttributeName': 'timestamp', 'KeyType': 'RANGE'}
            ],
            AttributeDefinitions=[
                {'AttributeName': 'log_id', 'AttributeType': 'S'},
                {'AttributeName': 'timestamp', 'AttributeType': 'S'}
            ],
            BillingMode='PAY_PER_REQUEST'
        )
        
        yield table

@pytest.fixture
def sample_pending_log():
    """
    Fixture com log pendente de processamento
    """
    return {
        'log_id': 'TEST-LOG-001',
        'timestamp': '2025-11-21T10:00:00Z',
        'log_data': {
            'source': 'miro',
            'project_id': 'PROJ-123',
            'action': 'update',
            'field': 'target_value',
            'old_value': 100,
            'new_value': 200
        },
        'has_anomalies': {
            'value': False,
            'explanation': 'Não processado'
        }
    }

@pytest.fixture
def sample_normal_log():
    """
    Fixture com log normal (sem anomalia)
    """
    return {
        'log_id': 'TEST-LOG-002',
        'timestamp': '2025-11-21T11:00:00Z',
        'log_data': {
            'source': 'sharepoint',
            'project_id': 'PROJ-456',
            'action': 'update',
            'field': 'description',
            'old_value': 'Descrição antiga',
            'new_value': 'Nova descrição válida'
        },
        'has_anomalies': {
            'value': False,
            'explanation': 'Não processado'
        }
    }

@pytest.fixture
def sample_anomaly_log():
    """
    Fixture com log que deve ser detectado como anomalia
    """
    return {
        'log_id': 'TEST-LOG-003',
        'timestamp': '2025-11-21T12:00:00Z',
        'log_data': {
            'source': 'miro',
            'project_id': 'PROJ-789',
            'action': 'update',
            'field': 'target_value',
            'old_value': 100,
            'new_value': 250  # Mudança > 50%
        },
        'has_anomalies': {
            'value': False,
            'explanation': 'Não processado'
        }
    }

def test_t01_scan_pending_logs(mock_dynamodb, sample_pending_log):
    """
    Cenário T01: Verifica se a função _scan_pending_logs retorna apenas logs pendentes.
    """
    # Arrange: Insere log pendente
    mock_dynamodb.put_item(Item=sample_pending_log)
    
    # Insere log já processado (não deve ser retornado)
    processed_log = sample_pending_log.copy()
    processed_log['log_id'] = 'TEST-LOG-PROCESSED'
    processed_log['has_anomalies'] = {
        'value': True,
        'explanation': 'Anomalia detectada anteriormente'
    }
    mock_dynamodb.put_item(Item=processed_log)
    
    # Act: Executa scan
    pending_logs = _scan_pending_logs(mock_dynamodb)
    
    # Assert: Deve retornar apenas 1 log pendente
    assert len(pending_logs) == 1
    assert pending_logs[0]['log_id'] == 'TEST-LOG-001'
    assert pending_logs[0]['has_anomalies']['explanation'] == 'Não processado'
    print("\n[SUCESSO] _scan_pending_logs retornou apenas logs pendentes.")

@patch.dict(os.environ, {"TABLE_NAME": TABLE_NAME, "GEMINI_KEY": "fake-key"})
@patch('app.client')
@patch('app.lambda_client')
def test_t02_processamento_log_normal(mock_lambda_client, mock_gemini_client, mock_dynamodb, sample_normal_log):
    """
    Cenário T02: Processa log normal e verifica que não é marcado como anomalia.
    """
    # Arrange: Insere log normal
    mock_dynamodb.put_item(Item=sample_normal_log)
    
    # Mock resposta do Gemini indicando log normal
    mock_response = Mock()
    mock_response.text = json.dumps({
        "is_anomaly": False,
        "reason": "Log dentro dos padrões esperados."
    })
    mock_gemini_client.models.generate_content.return_value = mock_response
    
    # Act: Executa Lambda
    event = {}
    context = {}
    response = lambda_handler(event, context)
    
    # Assert: Verifica resposta
    assert response['statusCode'] == 200
    body = json.loads(response['body'])
    assert body['analisados'] == 1
    assert body['anomalias'] == 0
    
    # Verifica atualização no DynamoDB
    db_item = mock_dynamodb.get_item(Key={
        'log_id': 'TEST-LOG-002',
        'timestamp': '2025-11-21T11:00:00Z'
    })
    assert db_item['Item']['has_anomalies']['value'] is False
    assert "padrões esperados" in db_item['Item']['has_anomalies']['explanation']
    
    # Verifica que email NÃO foi enviado
    mock_lambda_client.invoke.assert_not_called()
    print("\n[SUCESSO] Log normal processado corretamente sem disparo de alerta.")

@patch.dict(os.environ, {"TABLE_NAME": TABLE_NAME, "GEMINI_KEY": "fake-key"})
@patch('app.client')
@patch('app.lambda_client')
def test_t03_detecta_anomalia_e_dispara_email(mock_lambda_client, mock_gemini_client, mock_dynamodb, sample_anomaly_log):
    """
    Cenário T03: Detecta anomalia e verifica envio de email.
    """
    # Arrange: Insere log com anomalia
    mock_dynamodb.put_item(Item=sample_anomaly_log)
    
    # Mock resposta do Gemini indicando anomalia
    mock_response = Mock()
    mock_response.text = json.dumps({
        "is_anomaly": True,
        "reason": "Alteração de target_value superior a 50% detectada."
    })
    mock_gemini_client.models.generate_content.return_value = mock_response
    
    # Act: Executa Lambda
    event = {}
    context = {}
    response = lambda_handler(event, context)
    
    # Assert: Verifica resposta
    assert response['statusCode'] == 200
    body = json.loads(response['body'])
    assert body['analisados'] == 1
    assert body['anomalias'] == 1
    
    # Verifica atualização no DynamoDB
    db_item = mock_dynamodb.get_item(Key={
        'log_id': 'TEST-LOG-003',
        'timestamp': '2025-11-21T12:00:00Z'
    })
    assert db_item['Item']['has_anomalies']['value'] is True
    assert "50%" in db_item['Item']['has_anomalies']['explanation']
    
    # Verifica que email FOI enviado
    mock_lambda_client.invoke.assert_called_once()
    call_args = mock_lambda_client.invoke.call_args
    assert call_args[1]['FunctionName'] == 'projeto_send_email'
    assert call_args[1]['InvocationType'] == 'Event'
    
    payload = json.loads(call_args[1]['Payload'])
    assert "Anomalia Detectada" in payload['assunto']
    assert "TEST-LOG-003" in payload['assunto']
    print("\n[SUCESSO] Anomalia detectada e email enviado corretamente.")

@patch.dict(os.environ, {"TABLE_NAME": TABLE_NAME, "GEMINI_KEY": "fake-key"})
@patch('app.client')
def test_t04_erro_gemini_nao_interrompe_processamento(mock_gemini_client, mock_dynamodb, sample_pending_log):
    """
    Cenário T04: Se Gemini falhar em um log, processamento continua nos demais.
    """
    # Arrange: Insere múltiplos logs
    mock_dynamodb.put_item(Item=sample_pending_log)
    
    log2 = sample_pending_log.copy()
    log2['log_id'] = 'TEST-LOG-004'
    log2['timestamp'] = '2025-11-21T13:00:00Z'
    mock_dynamodb.put_item(Item=log2)
    
    # Mock: Primeiro log com erro JSON, segundo log com sucesso
    mock_responses = [
        Mock(text="Invalid JSON response"),  # Erro
        Mock(text=json.dumps({"is_anomaly": False, "reason": "OK"}))  # Sucesso
    ]
    mock_gemini_client.models.generate_content.side_effect = mock_responses
    
    # Act: Executa Lambda
    response = lambda_handler({}, {})
    
    # Assert: Lambda deve processar ambos mesmo com erro no primeiro
    assert response['statusCode'] == 200
    body = json.loads(response['body'])
    # O primeiro log teve erro JSON e não foi atualizado, apenas o segundo
    assert body['analisados'] == 2
    print("\n[SUCESSO] Erro no Gemini não interrompeu processamento dos demais logs.")

@patch('app.lambda_client')
@patch('app.client.models.generate_content')
@patch('app.dynamodb')
def test_t05_multiplos_logs_processamento_batch(mock_dynamodb_app, mock_generate, mock_lambda_client, mock_dynamodb):
    """
    Cenário T05: Processa múltiplos logs em batch e verifica contadores.
    """
    # Arrange: Configura o mock do dynamodb no app
    mock_dynamodb_app.Table.return_value = mock_dynamodb
    
    # Insere 5 logs pendentes
    logs = []
    for i in range(5):
        log = {
            'log_id': f'TEST-LOG-BATCH-{i:03d}',
            'timestamp': f'2025-11-21T{10+i:02d}:00:00Z',
            'log_data': {
                'source': 'test',
                'action': 'test_action',
                'value': i * 10
            },
            'has_anomalies': {
                'value': False,
                'explanation': 'Não processado'
            }
        }
        mock_dynamodb.put_item(Item=log)
        logs.append(log)
    
    # Mock: 3 normais, 2 anomalias
    mock_responses = [
        Mock(text=json.dumps({"is_anomaly": False, "reason": "Normal"})),
        Mock(text=json.dumps({"is_anomaly": True, "reason": "Anomalia"})),
        Mock(text=json.dumps({"is_anomaly": False, "reason": "Normal"})),
        Mock(text=json.dumps({"is_anomaly": True, "reason": "Anomalia"})),
        Mock(text=json.dumps({"is_anomaly": False, "reason": "Normal"})),
    ]
    mock_generate.side_effect = mock_responses
    
    # Act
    response = lambda_handler({}, {})
    
    # Assert
    assert response['statusCode'] == 200
    body = json.loads(response['body'])
    assert body['analisados'] == 5
    assert body['anomalias'] == 2
    print("\n[SUCESSO] Processamento em batch de 5 logs executado corretamente.")
