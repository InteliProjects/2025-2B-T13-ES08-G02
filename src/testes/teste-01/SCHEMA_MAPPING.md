# Mapeamento Rápido: Payload → Features → Anomalias

## Fluxo de Dados

```
API Gateway → Lambda Ingest → DynamoDB → Lambda Process → Gemini → Alertas
               (Python)        (logs_pmo_metro)  (Python)
```

## Tabela de Mapeamento por Tipo de Evento

| Event Type | Campos Payload | Features Derivadas | Regra de Anomalia | Threshold |
|-----------|----------------|-------------------|-------------------|-----------|
| `budget_change` | `budget_old`, `budget_new` | `delta_budget_percent` | abs(delta) > 50% | ±50% |
| `schedule_change` | `deadline_old`, `deadline_new` | `delta_days` | Atraso significativo | > 90 dias |
| `schedule_change` | `progress_old`, `progress_new` | `delta_progress` | Regresso de progresso | < -20% |
| `mass_delete` | `deleted_count`, `entity_type` | `batch_size`, `entity_type` | Exclusão em massa | > 20 itens |
| Qualquer | `timestamp` | `is_night_operation` | Operação noturna | 00h-05h BRT |

## Cálculos de Features

### delta_budget_percent
```python
delta_budget_percent = ((budget_new - budget_old) / budget_old) * 100
```

### delta_days
```python
from datetime import datetime
d1 = datetime.fromisoformat(deadline_old)
d2 = datetime.fromisoformat(deadline_new)
delta_days = (d2 - d1).days
```

### delta_progress
```python
delta_progress = progress_new - progress_old
```

### is_night_operation
```python
import pytz
dt = datetime.fromisoformat(timestamp)
sao_paulo_tz = pytz.timezone('America/Sao_Paulo')
local_dt = dt.astimezone(sao_paulo_tz)
is_night_operation = 0 <= local_dt.hour < 5
```

### batch_size
```python
batch_size = payload.get('deleted_count', 0)
```

## Estrutura de Dados Simplificada

### Entrada (API Gateway Body)
```
{
  source*
  event_type*
  timestamp*
  project_id
  user_id
  payload* { ... }
}
```
*campos obrigatórios

### Processamento (Lambda Ingest)
1. Validar campos obrigatórios
2. Calcular features derivadas
3. Gerar log_id (UUID)
4. Montar item DynamoDB

### Armazenamento (DynamoDB)
```
{
  log_id: UUID (PK)
  timestamp: ISO8601 (SK)
  has_anomalies: {
    value: false
    explanation: "Não processado"
  }
  log_data: {
    source
    event_type
    project_id
    user_id
    features: { ... }
  }
}
```

### Processamento (Lambda Process + Gemini)
1. Scan: `has_anomalies.explanation = "Não processado"`
2. Montar prompt com features
3. Análise Gemini
4. Update: `has_anomalies = { value, explanation }`

## Códigos de Resposta HTTP

| Código | Situação | Body |
|--------|----------|------|
| 201 | Sucesso | `{ "log_id": "...", "timestamp": "..." }` |
| 400 | Validação falhou | `{ "error": "..." }` |
| 500 | Erro interno | `{ "error": "..." }` |

## Checklist de Implementação

### Lambda Ingest (Python)
- [ ] Validar campos obrigatórios (source, event_type, timestamp, payload)
- [ ] Validar valores permitidos (source: miro/sharepoint)
- [ ] Gerar UUID para log_id
- [ ] Calcular is_night_operation
- [ ] Calcular delta_budget_percent (se aplicável)
- [ ] Calcular delta_days (se aplicável)
- [ ] Calcular delta_progress (se aplicável)
- [ ] Calcular batch_size e entity_type (se aplicável)
- [ ] Montar item DynamoDB com schema correto
- [ ] Gravar no DynamoDB usando boto3
- [ ] Retornar HTTP 201 com log_id e timestamp
- [ ] Tratar erros com HTTP 400/500 apropriado

### Gerador de Logs (Notebook)
- [ ] Função get_miro_log() com formato canônico
- [ ] Função get_sharepoint_log() com formato canônico
- [ ] Função get_budget_change_log() com variações grandes
- [ ] Função get_schedule_change_log() com atrasos/regressos
- [ ] Função get_mass_delete_log() com contagens altas
- [ ] Helper para gerar timestamps noturnos (00h-05h)
- [ ] Helper para gerar timestamps diurnos
- [ ] Loop com probabilidade configurável de anomalias
- [ ] Envio via requests.post para API_GATEWAY_URL

### Testes (teste-01.py)
- [ ] T01: Payload válido → HTTP 201 → Verificar DynamoDB (PK+SK)
- [ ] T02: Payload incompleto → HTTP 400 com campo "error"
- [ ] T03: Tipos numéricos → HTTP 201 com Decimal correto
- [ ] T04 (opcional): Anomalia simulada → Verificar features calculadas

### Lambda Process (Ajuste de Prompt)
- [ ] Referenciar explicitamente log_data.features no prompt
- [ ] Incluir thresholds nas regras de anomalia
- [ ] Manter formato de resposta JSON do Gemini

