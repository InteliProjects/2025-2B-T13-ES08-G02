# Schema Unificado de Logs Miro/SharePoint

## 1. Modelo Canônico de Payload (API Gateway)

### 1.1 Estrutura Básica

Todos os logs enviados para o endpoint da Lambda de ingestão devem seguir este formato:

```json
{
  "source": "miro" | "sharepoint",
  "event_type": "string",
  "timestamp": "ISO 8601 string",
  "project_id": "string",
  "user_id": "string (opcional)",
  "payload": {
    // Campos específicos por tipo de evento
  }
}
```

### 1.2 Campos Obrigatórios

- `source`: Origem do log ("miro" ou "sharepoint")
- `event_type`: Tipo de evento (ex: "budget_change", "mass_delete", etc.)
- `timestamp`: Data/hora do evento em formato ISO 8601
- `payload`: Objeto contendo dados específicos do evento

### 1.3 Campos Opcionais

- `project_id`: Identificador do projeto (recomendado para análise)
- `user_id`: Identificador do usuário que executou a ação

## 2. Tipos de Eventos e Payloads Específicos

### 2.1 Alteração de Orçamento (Budget Change)

**Cenário de Negócio**: Detectar alterações de orçamento > ±50%

```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T14:30:00-03:00",
  "project_id": "PRJ-Met-001",
  "user_id": "user@metro.sp.gov.br",
  "payload": {
    "budget_old": 1000000.00,
    "budget_new": 1600000.00,
    "change_reason": "string (opcional)"
  }
}
```

**Campos derivados gerados pela Lambda**:
- `delta_budget_percent`: Percentual de variação calculado como `((budget_new - budget_old) / budget_old) * 100`

### 2.2 Alteração de Cronograma (Schedule Change)

**Cenário de Negócio**: Detectar mudanças significativas em prazo ou progresso

```json
{
  "source": "sharepoint",
  "event_type": "schedule_change",
  "timestamp": "2025-11-25T02:15:00-03:00",
  "project_id": "PRJ-Met-002",
  "user_id": "user@metro.sp.gov.br",
  "payload": {
    "deadline_old": "2026-06-30",
    "deadline_new": "2026-12-31",
    "progress_old": 45.5,
    "progress_new": 15.0,
    "change_reason": "string (opcional)"
  }
}
```

**Campos derivados gerados pela Lambda**:
- `delta_days`: Diferença em dias entre `deadline_new` e `deadline_old`
- `delta_progress`: Diferença percentual entre `progress_new` e `progress_old`

### 2.3 Exclusão em Massa (Mass Delete)

**Cenário de Negócio**: Detectar exclusões em lote de cards (Miro) ou arquivos (SharePoint)

```json
{
  "source": "miro",
  "event_type": "mass_delete",
  "timestamp": "2025-11-25T03:45:00-03:00",
  "project_id": "PRJ-Met-003",
  "user_id": "user@metro.sp.gov.br",
  "payload": {
    "entity_type": "card" | "file",
    "deleted_count": 50,
    "deleted_ids": ["id1", "id2", "..."],
    "deletion_reason": "string (opcional)"
  }
}
```

**Campos derivados gerados pela Lambda**:
- `batch_size`: Valor de `deleted_count`
- `entity_type`: Tipo de entidade excluída

### 2.4 Operações em Horário Suspeito

**Cenário de Negócio**: Detectar operações realizadas fora do horário comercial (00h-05h)

Qualquer evento com timestamp entre 00h e 05h (horário de Brasília) será marcado automaticamente.

**Campo derivado gerado pela Lambda**:
- `is_night_operation`: Boolean indicando se o evento ocorreu entre 00h-05h

### 2.5 Atualização de Status de Projeto (Project Status Update)

Evento genérico para atualizações de status que não se encaixam nas categorias acima.

```json
{
  "source": "sharepoint",
  "event_type": "project_status_update",
  "timestamp": "2025-11-25T10:00:00-03:00",
  "project_id": "PRJ-Met-001",
  "payload": {
    "current_phase": "string",
    "health_score": "Green" | "Yellow" | "Red",
    "schedule": {
      "spi": 0.85,
      "progress_percentage": 45.5,
      "forecast_completion_date": "2027-02-15"
    },
    "risks": [
      {
        "risk_id": "string",
        "description": "string",
        "probability": "string",
        "impact": "string",
        "status": "string"
      }
    ]
  }
}
```

## 3. Schema de Armazenamento DynamoDB

### 3.1 Estrutura da Tabela

Tabela: `logs_pmo_metro`

**Chaves**:
- `log_id` (String, Partition Key): UUID gerado pela Lambda
- `timestamp` (String, Sort Key): Timestamp ISO 8601 do evento

### 3.2 Atributos

```json
{
  "log_id": "uuid-v4-string",
  "timestamp": "2025-11-25T14:30:00-03:00",
  "has_anomalies": {
    "value": false,
    "explanation": "Não processado"
  },
  "log_data": {
    "source": "string",
    "event_type": "string",
    "project_id": "string",
    "user_id": "string",
    "features": {
      "is_night_operation": false,
      "delta_budget_percent": 60.0,
      "delta_days": 183,
      "delta_progress": -30.5,
      "batch_size": 50,
      "entity_type": "card"
    },
    "payload_original": {
      // Dados originais do payload (opcional, para auditoria)
    }
  }
}
```

### 3.3 Campos Detalhados

#### `has_anomalies` (Map)
- `value` (Boolean): Indica se há anomalia detectada
- `explanation` (String): Explicação da anomalia ou status de processamento

Valores possíveis de `explanation`:
- `"Não processado"`: Log ainda não foi analisado pela Lambda de processamento
- `"Sem anomalias detectadas"`: Log foi analisado e não apresenta anomalias
- `"[descrição]"`: Descrição específica da anomalia detectada pelo Gemini

#### `log_data` (Map)
Campos de negócio relevantes para análise:

- `source`: Origem do log
- `event_type`: Tipo do evento
- `project_id`: Identificador do projeto
- `user_id`: Identificador do usuário (quando disponível)
- `features`: Mapa com features derivadas calculadas pela Lambda de ingestão
- `payload_original`: Payload original para auditoria (opcional)

#### `log_data.features` (Map)
Features derivadas calculadas automaticamente:

- `is_night_operation` (Boolean): Evento ocorreu entre 00h-05h BRT
- `delta_budget_percent` (Number): Variação percentual de orçamento
- `delta_days` (Number): Variação em dias do prazo
- `delta_progress` (Number): Variação percentual do progresso
- `batch_size` (Number): Quantidade de itens excluídos em operações de mass delete
- `entity_type` (String): Tipo de entidade em operações de mass delete

## 4. Mapeamento de Anomalias para Features

### 4.1 Horário Suspeito (Madrugada)

**Regra de Negócio**: Operações críticas entre 00h-05h são suspeitas

**Feature**: `is_night_operation = true`

**Cálculo**: Converter timestamp para timezone America/Sao_Paulo e verificar se hora está entre 0 e 5.

**Aplicável a**: Todos os eventos

### 4.2 Alteração Significativa de Orçamento

**Regra de Negócio**: Variação > ±50% é anômala

**Feature**: `delta_budget_percent > 50 OR delta_budget_percent < -50`

**Cálculo**: `((budget_new - budget_old) / budget_old) * 100`

**Aplicável a**: `event_type = "budget_change"`

### 4.3 Exclusão em Massa

**Regra de Negócio**: Exclusão de mais de X itens de uma vez é suspeita (threshold a definir)

**Feature**: `batch_size > threshold` (sugestão: threshold = 20)

**Cálculo**: `batch_size = deleted_count`

**Aplicável a**: `event_type = "mass_delete"`

### 4.4 Alteração Drástica de Cronograma

**Regra de Negócio**: Atraso > 90 dias ou regresso de progresso > 20% é anômalo

**Features**: 
- `delta_days > 90` (atraso)
- `delta_progress < -20` (regresso)

**Cálculos**:
- `delta_days`: Diferença em dias entre deadline_new e deadline_old
- `delta_progress`: `progress_new - progress_old`

**Aplicável a**: `event_type = "schedule_change"`

## 5. Regras de Validação da Lambda de Ingestão

### 5.1 Validação de Campos Obrigatórios

A Lambda deve retornar **HTTP 400** se qualquer um destes campos estiver ausente:
- `source`
- `event_type`
- `timestamp`
- `payload`

Mensagem de erro: `{"error": "Campo obrigatório ausente: [nome_do_campo]"}`

### 5.2 Validação de Valores

- `source` deve ser "miro" ou "sharepoint"
- `timestamp` deve ser parseable como ISO 8601
- `payload` deve ser um objeto (não pode ser null ou string)

### 5.3 Resposta de Sucesso

HTTP 201 com corpo:
```json
{
  "log_id": "uuid-gerado",
  "timestamp": "timestamp-normalizado"
}
```

## 6. Integração com Lambda de Processamento

### 6.1 Consumo das Features

A Lambda `process_data/app.py` consome os registros com `has_anomalies.explanation = "Não processado"`.

O prompt enviado ao Gemini deve referenciar explicitamente as features calculadas:

```python
prompt = f"""
Analise este log de auditoria do Metrô (Sistema PMO).

DADOS DO LOG:
{json.dumps(log_data, default=str)}

FEATURES CALCULADAS:
- Operação noturna: {features.get('is_night_operation', False)}
- Variação de orçamento: {features.get('delta_budget_percent', 0)}%
- Variação de prazo: {features.get('delta_days', 0)} dias
- Variação de progresso: {features.get('delta_progress', 0)}%
- Tamanho do lote (exclusão): {features.get('batch_size', 0)}

REGRAS DE ANOMALIA:
1. Alterações de orçamento > 50% são suspeitas
2. Operações entre 00h-05h são suspeitas
3. Exclusão em massa (> 20 itens) é suspeita
4. Atraso > 90 dias ou regresso de progresso > 20% é suspeito

Responda APENAS um JSON neste formato:
{{
    "is_anomaly": true/false,
    "reason": "Explicação curta do motivo"
}}
"""
```

### 6.2 Atualização do Status

Após análise, a Lambda de processamento atualiza:

```python
table.update_item(
    Key={'log_id': log_id, 'timestamp': timestamp},
    UpdateExpression="SET has_anomalies = :new_status",
    ExpressionAttributeValues={
        ':new_status': {
            'value': is_anomaly,
            'explanation': reason
        }
    }
)
```

## 7. Exemplos Completos

### 7.1 Exemplo: Alteração de Orçamento Anômala + Horário Suspeito

**Payload Enviado**:
```json
{
  "source": "sharepoint",
  "event_type": "budget_change",
  "timestamp": "2025-11-25T02:30:00-03:00",
  "project_id": "PRJ-Met-001",
  "user_id": "user@metro.sp.gov.br",
  "payload": {
    "budget_old": 1000000.00,
    "budget_new": 1800000.00
  }
}
```

**Item Gravado no DynamoDB**:
```json
{
  "log_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "timestamp": "2025-11-25T02:30:00-03:00",
  "has_anomalies": {
    "value": false,
    "explanation": "Não processado"
  },
  "log_data": {
    "source": "sharepoint",
    "event_type": "budget_change",
    "project_id": "PRJ-Met-001",
    "user_id": "user@metro.sp.gov.br",
    "features": {
      "is_night_operation": true,
      "delta_budget_percent": 80.0
    }
  }
}
```

**Análise Esperada do Gemini**:
```json
{
  "is_anomaly": true,
  "reason": "Alteração de orçamento de 80% realizada às 02h30 (horário suspeito)"
}
```

### 7.2 Exemplo: Exclusão em Massa

**Payload Enviado**:
```json
{
  "source": "miro",
  "event_type": "mass_delete",
  "timestamp": "2025-11-25T15:00:00-03:00",
  "project_id": "PRJ-Met-002",
  "user_id": "admin@metro.sp.gov.br",
  "payload": {
    "entity_type": "card",
    "deleted_count": 45,
    "deleted_ids": ["card-1", "card-2", "..."]
  }
}
```

**Item Gravado no DynamoDB**:
```json
{
  "log_id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
  "timestamp": "2025-11-25T15:00:00-03:00",
  "has_anomalies": {
    "value": false,
    "explanation": "Não processado"
  },
  "log_data": {
    "source": "miro",
    "event_type": "mass_delete",
    "project_id": "PRJ-Met-002",
    "user_id": "admin@metro.sp.gov.br",
    "features": {
      "is_night_operation": false,
      "batch_size": 45,
      "entity_type": "card"
    }
  }
}
```

**Análise Esperada do Gemini**:
```json
{
  "is_anomaly": true,
  "reason": "Exclusão em massa de 45 cards detectada"
}
```

## 8. Thresholds e Configurações Recomendadas

| Anomalia | Threshold Recomendado | Justificativa |
|----------|----------------------|---------------|
| Horário suspeito | 00h-05h | Período fora do expediente administrativo |
| Alteração de orçamento | ±50% | Variações significativas requerem aprovação múltipla |
| Exclusão em massa | > 20 itens | Operações normais raramente excedem este limite |
| Atraso de cronograma | > 90 dias | Impacto significativo no planejamento |
| Regresso de progresso | < -20% | Indica possível erro ou problema grave |

## 9. Próximos Passos

1. Implementar a Lambda Python de ingestão baseada neste schema
2. Atualizar o gerador de logs para produzir eventos em todos os formatos especificados
3. Atualizar os testes para validar todos os cenários
4. Ajustar o prompt do Gemini na Lambda de processamento para consumir as features calculadas

