import boto3
import uuid
import json
from datetime import datetime

# Configuração
TABLE_NAME = "logs_pmo_metro"
REGION = "us-east-2"

dynamodb = boto3.resource('dynamodb', region_name=REGION)
table = dynamodb.Table(TABLE_NAME)

# Cenários de Teste
logs_to_insert = [
    # 1. NORMAL (Dia de semana, horário comercial, alteração pequena) - Esperado: False
    {
        "description": "CENÁRIO 1: Normal",
        "timestamp": "2025-11-19T10:30:00", # Quarta-feira
        "log_data": {
            "user": "analista_senior",
            "action": "UPDATE_KPI",
            "payload": { "metric": "spi", "old_value": 0.98, "new_value": 0.99 }, # Variação pequena
            "project": "Linha 4 Amarela"
        }
    },
    # 2. ANOMALIA: HORÁRIO (Madrugada) - Esperado: True
    {
        "description": "CENÁRIO 2: Trabalho de Madrugada",
        "timestamp": "2025-11-20T03:15:00", # Quinta-feira, mas 3 da manhã
        "log_data": {
            "user": "estagiario_noturno",
            "action": "VIEW_REPORT",
            "payload": { "report_id": "financeiro_2025" },
            "project": "Linha 4 Amarela"
        }
    },
    # 3. ANOMALIA: FIM DE SEMANA - Esperado: True
    {
        "description": "CENÁRIO 3: Acesso no Domingo",
        "timestamp": "2025-11-23T14:00:00", # 23/11/2025 é Domingo
        "log_data": {
            "user": "gerente_projetos",
            "action": "LOGIN",
            "payload": { "device": "mobile" },
            "project": "Expansão Norte"
        }
    },
    # 4. ANOMALIA: MUDANÇA BRUSCA (KPI caindo muito) - Esperado: True
    {
        "description": "CENÁRIO 4: Queda Brusca de Indicador",
        "timestamp": "2025-11-21T15:00:00",
        "log_data": {
            "user": "sistema_automacao",
            "action": "UPDATE_METRIC",
            "payload": { 
                "metric": "progress_percentage", 
                "old_value": 85.0, 
                "new_value": 40.0 # Queda > 20%
            },
            "project": "Manutenção Via"
        }
    },
    # 5. ANOMALIA: TEXTO SUSPEITO (SQL Injection / Lixo) - Esperado: True
    {
        "description": "CENÁRIO 5: Texto Corrompido/Injeção",
        "timestamp": "2025-11-21T16:45:00",
        "log_data": {
            "user": "unknown",
            "action": "COMMENT_ADD",
            "payload": { 
                "comment": "DROP TABLE users; -- x8s7d8a7sd8as7d" 
            },
            "project": "Portal Admin"
        }
    },
    # 6. NORMAL (Outro exemplo válido) - Esperado: False
    {
        "description": "CENÁRIO 6: Atualização de Cronograma Futuro",
        "timestamp": "2025-11-21T09:00:00",
        "log_data": {
            "user": "planejamento",
            "action": "UPDATE_DEADLINE",
            "payload": { "task": "Concretagem", "new_date": "2026-01-01" },
            "project": "Obra Sul"
        }
    }
]

print(f"Iniciando carga na tabela: {TABLE_NAME}...")

for scenario in logs_to_insert:
    item_id = str(uuid.uuid4())
    
    item = {
        "log_id": item_id,
        "timestamp": scenario["timestamp"],
        "has_anomalies": {
            "value": False,            # Começa sempre false
            "explanation": "Não processado"
        },
        "log_data": scenario["log_data"]
    }
    
    try:
        table.put_item(Item=item)
        print(f"[OK] Inserido: {scenario['description']} (ID: {item_id})")
    except Exception as e:
        print(f"[ERRO] Falha ao inserir {scenario['description']}: {e}")

print("\nCarga concluída! Agora vá na Lambda e clique em TEST.")