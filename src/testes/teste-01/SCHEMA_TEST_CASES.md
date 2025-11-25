# Casos de Teste para Schema Unificado

## Cenários de Teste de Validação (Lambda Ingest)

### V01 - Payload Mínimo Válido
**Objetivo**: Verificar que campos obrigatórios mínimos são aceitos

**Input**:
```json
{
  "source": "miro",
  "event_type": "test_event",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "payload": {}
}
```

**Expectativa**: HTTP 201

**Verificações DynamoDB**:
- `log_id` existe e é UUID válido
- `timestamp` existe
- `has_anomalies.value` = false
- `has_anomalies.explanation` = "Não processado"
- `log_data.source` = "miro"
- `log_data.event_type` = "test_event"

### V02 - Falta Campo source
**Objetivo**: Validar rejeição de payload sem source

**Input**:
```json
{
  "event_type": "test",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "payload": {}
}
```

**Expectativa**: HTTP 400

**Body**:
```json
{
  "error": "Campo obrigatório ausente: source"
}
```

### V03 - Falta Campo event_type
**Input**:
```json
{
  "source": "miro",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "payload": {}
}
```

**Expectativa**: HTTP 400

### V04 - Falta Campo timestamp
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "test",
  "payload": {}
}
```

**Expectativa**: HTTP 400

### V05 - Falta Campo payload
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "test",
  "timestamp": "2025-11-25T10:00:00-03:00"
}
```

**Expectativa**: HTTP 400

### V06 - source Inválido
**Input**:
```json
{
  "source": "invalid_source",
  "event_type": "test",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "payload": {}
}
```

**Expectativa**: HTTP 400

**Body**:
```json
{
  "error": "source deve ser 'miro' ou 'sharepoint'"
}
```

### V07 - Campos Numéricos Float/Decimal
**Objetivo**: Verificar conversão correta de tipos numéricos

**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "test",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "payload": {
    "spi": 0.85,
    "progress": 45.5,
    "budget": 1000000.50
  }
}
```

**Expectativa**: HTTP 201

**Verificações DynamoDB**:
- Valores numéricos armazenados como Decimal
- Não há perda de precisão

## Cenários de Teste de Features (Lambda Ingest)

### F01 - Horário Noturno (Anomalia)
**Objetivo**: Verificar cálculo de is_night_operation para horário suspeito

**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T02:30:00-03:00",
  "project_id": "PRJ-001",
  "user_id": "user@test.com",
  "payload": {
    "budget_old": 1000000,
    "budget_new": 1100000
  }
}
```

**Expectativa**: HTTP 201

**Verificações DynamoDB**:
- `log_data.features.is_night_operation` = true
- `log_data.features.delta_budget_percent` = 10.0

### F02 - Horário Comercial (Normal)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T14:30:00-03:00",
  "project_id": "PRJ-001",
  "user_id": "user@test.com",
  "payload": {
    "budget_old": 1000000,
    "budget_new": 1100000
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.is_night_operation` = false

### F03 - Aumento de Orçamento > 50% (Anomalia)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-002",
  "user_id": "user@test.com",
  "payload": {
    "budget_old": 1000000,
    "budget_new": 1800000
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_budget_percent` = 80.0
- `log_data.project_id` = "PRJ-002"
- `log_data.user_id` = "user@test.com"

### F04 - Redução de Orçamento > 50% (Anomalia)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-003",
  "payload": {
    "budget_old": 1000000,
    "budget_new": 400000
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_budget_percent` = -60.0

### F05 - Alteração de Orçamento Normal
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-004",
  "payload": {
    "budget_old": 1000000,
    "budget_new": 1100000
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_budget_percent` = 10.0

### F06 - Atraso de Cronograma > 90 dias (Anomalia)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "schedule_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-005",
  "payload": {
    "deadline_old": "2026-03-31",
    "deadline_new": "2026-12-31"
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_days` = 275 (aproximado, dependendo de ano bissexto)

### F07 - Antecipação de Cronograma
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "schedule_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-006",
  "payload": {
    "deadline_old": "2026-12-31",
    "deadline_new": "2026-06-30"
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_days` < 0 (valor negativo indica antecipação)

### F08 - Regresso de Progresso > 20% (Anomalia)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "schedule_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-007",
  "payload": {
    "progress_old": 75.0,
    "progress_new": 50.0
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_progress` = -25.0

### F09 - Avanço Normal de Progresso
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "schedule_change",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-008",
  "payload": {
    "progress_old": 50.0,
    "progress_new": 60.0
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.delta_progress` = 10.0

### F10 - Exclusão em Massa de Cards (Anomalia)
**Input**:
```json
{
  "source": "miro",
  "event_type": "mass_delete",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-009",
  "user_id": "admin@test.com",
  "payload": {
    "entity_type": "card",
    "deleted_count": 45,
    "deleted_ids": ["card-1", "card-2", "card-3"]
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.batch_size` = 45
- `log_data.features.entity_type` = "card"

### F11 - Exclusão em Massa de Arquivos (Anomalia)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "mass_delete",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-010",
  "user_id": "admin@test.com",
  "payload": {
    "entity_type": "file",
    "deleted_count": 30,
    "deleted_ids": ["file-1", "file-2"]
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.batch_size` = 30
- `log_data.features.entity_type` = "file"

### F12 - Exclusão Normal (< 20 itens)
**Input**:
```json
{
  "source": "miro",
  "event_type": "mass_delete",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-011",
  "payload": {
    "entity_type": "card",
    "deleted_count": 5
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.batch_size` = 5

## Cenários de Teste Combinados (Múltiplas Anomalias)

### C01 - Orçamento + Horário Noturno (Anomalia Dupla)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T03:00:00-03:00",
  "project_id": "PRJ-012",
  "user_id": "suspicious@test.com",
  "payload": {
    "budget_old": 1000000,
    "budget_new": 2000000
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.is_night_operation` = true
- `log_data.features.delta_budget_percent` = 100.0

**Expectativa de Análise do Gemini**:
- `is_anomaly` = true
- `reason` deve mencionar ambas anomalias

### C02 - Cronograma + Progresso + Horário (Anomalia Tripla)
**Input**:
```json
{
  "source": "sharepoint",
  "event_type": "schedule_change",
  "timestamp": "2025-11-25T01:30:00-03:00",
  "project_id": "PRJ-013",
  "user_id": "suspicious@test.com",
  "payload": {
    "deadline_old": "2026-03-31",
    "deadline_new": "2027-03-31",
    "progress_old": 80.0,
    "progress_new": 50.0
  }
}
```

**Verificações DynamoDB**:
- `log_data.features.is_night_operation` = true
- `log_data.features.delta_days` = 365
- `log_data.features.delta_progress` = -30.0

## Cenários de Teste de Integração (Lambda Process)

### I01 - Processamento de Log Normal
**Pré-condição**: Log inserido no DynamoDB via Lambda Ingest

**DynamoDB Estado Inicial**:
```json
{
  "log_id": "test-uuid-001",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "has_anomalies": {
    "value": false,
    "explanation": "Não processado"
  },
  "log_data": {
    "source": "sharepoint",
    "event_type": "test",
    "features": {
      "is_night_operation": false
    }
  }
}
```

**Ação**: Executar Lambda Process

**DynamoDB Estado Final Esperado**:
```json
{
  "log_id": "test-uuid-001",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "has_anomalies": {
    "value": false,
    "explanation": "Sem anomalias detectadas"
  },
  "log_data": { ... }
}
```

### I02 - Processamento de Anomalia
**DynamoDB Estado Inicial**:
```json
{
  "log_id": "test-uuid-002",
  "timestamp": "2025-11-25T02:00:00-03:00",
  "has_anomalies": {
    "value": false,
    "explanation": "Não processado"
  },
  "log_data": {
    "source": "sharepoint",
    "event_type": "budget_change",
    "project_id": "PRJ-001",
    "features": {
      "is_night_operation": true,
      "delta_budget_percent": 80.0
    }
  }
}
```

**DynamoDB Estado Final Esperado**:
```json
{
  "has_anomalies": {
    "value": true,
    "explanation": "[Descrição da anomalia gerada pelo Gemini]"
  }
}
```

**Verificações Adicionais**:
- Email de alerta enviado
- Lambda send_email invocada

## Matriz de Cobertura

| Cenário | Validação | Feature | Integração | Prioridade |
|---------|-----------|---------|------------|------------|
| V01-V07 | ✓ | - | - | Alta |
| F01-F02 | - | ✓ (horário) | - | Alta |
| F03-F05 | - | ✓ (orçamento) | - | Alta |
| F06-F09 | - | ✓ (cronograma) | - | Alta |
| F10-F12 | - | ✓ (mass delete) | - | Alta |
| C01-C02 | - | ✓ (combinado) | - | Média |
| I01-I02 | - | - | ✓ | Alta |

## Implementação dos Testes

### Estrutura Sugerida para teste-01.py

```python
import pytest
import requests
import boto3
from datetime import datetime

API_URL = "..."
TABLE_NAME = "logs_pmo_metro"
REGION = "us-east-2"

dynamodb = boto3.resource('dynamodb', region_name=REGION)
table = dynamodb.Table(TABLE_NAME)

class TestValidation:
    """Testes de validação de payload"""
    
    def test_v01_payload_minimo_valido(self):
        # Implementação
        pass
    
    def test_v02_falta_source(self):
        # Implementação
        pass
    
    # ... outros testes de validação

class TestFeatures:
    """Testes de cálculo de features"""
    
    def test_f01_horario_noturno(self):
        # Implementação
        pass
    
    def test_f03_aumento_orcamento_anomalo(self):
        # Implementação
        pass
    
    # ... outros testes de features

class TestIntegration:
    """Testes de integração end-to-end"""
    
    def test_i01_processamento_normal(self):
        # Implementação
        pass
    
    def test_i02_processamento_anomalia(self):
        # Implementação
        pass
```

## Critérios de Aceitação

Para cada cenário de teste, considerar aprovado quando:

1. **Validação**:
   - Código HTTP correto
   - Body de resposta no formato esperado
   - Mensagens de erro claras e específicas

2. **Features**:
   - Valores calculados com precisão
   - Campos corretos no DynamoDB
   - Tipos de dados adequados (Decimal para números)

3. **Integração**:
   - Fluxo completo funcional
   - Estado final do DynamoDB correto
   - Alertas disparados quando necessário

