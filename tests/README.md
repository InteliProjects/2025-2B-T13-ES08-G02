# Estrutura de Testes

Este diretório centraliza todos os testes automatizados do projeto, organizados por tipo e escopo.

## Estrutura de Diretórios

```text
tests/
├── unit/           # Testes unitários (isolados)
│   ├── lambdas/    # Testes das AWS Lambdas (Python e Node.js)
│   └── miro-log-simulator/ # Testes do backend do simulador
├── integration/    # Testes de integração (fluxos completos)
├── performance/    # Testes de carga e performance
└── lib/            # Bibliotecas e utilitários compartilhados pelos testes
```

## Descrição dos Testes

### 1. Testes Unitários (`tests/unit/`)
Testam funções e componentes isoladamente, sem depender de infraestrutura externa real (usando mocks quando necessário).

*   **Lambdas**:
    *   `process_data`: Testes Python (Pytest) para a Lambda de processamento de dados.
    *   `send_email`: Testes Node.js (Jest/Native) para a Lambda de envio de e-mail.
*   **Miro Log Simulator**: Testes para as rotas, geradores e serviços do backend do simulador.

### 2. Testes de Integração (`tests/integration/`)
Verificam a comunicação entre diferentes partes do sistema.
*   Exemplo: `test_logs_ingestion.js` valida o fluxo completo desde a geração do log, envio para o API Gateway, até a persistência no DynamoDB.

### 3. Testes de Performance (`tests/performance/`)
Avaliam o comportamento do sistema sob carga.
*   Exemplo: `test_traceability.js` realiza testes de estresse para garantir que todos os logs enviados sejam processados e rastreáveis.

## Como Executar

### Pré-requisitos
Certifique-se de ter as dependências instaladas nos respectivos diretórios de origem (ex: `pip install -r requirements.txt` para Python, `npm install` para Node.js).

### Exemplos de Execução

**Python (Unitários):**
```bash
pytest tests/unit/lambdas/process_data/
```

**Node.js (Unitários):**
```bash
# Para testes que usam Jest (ex: Miro Simulator)
npm test --prefix src/miro-log-simulator/backend

# Para testes nativos ou específicos
node tests/unit/lambdas/send_email/test_anomaly_alert_handler.js
```

**Integração e Performance:**
```bash
# Teste de Ingestão
node tests/integration/test_logs_ingestion.js

# Teste de Rastreabilidade/Performance
node tests/performance/test_traceability.js
```

