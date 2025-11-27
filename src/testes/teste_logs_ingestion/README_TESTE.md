# Documentação: Teste Integrado do Gerador de Logs e Lambda

Este documento explica como executar os testes que validam o gerador de logs (`MetroLogGenerator`), a função Lambda de ingestão (`receive_data`) e a persistência de dados no DynamoDB.

## 📋 Visão Geral

O arquivo `teste-gerador-lambda.js` executa testes end-to-end que validam:

1. **Geração de logs** pelo `MetroLogGenerator`
2. **Envio de logs** para a Lambda via API Gateway
3. **Validação de schema** pela Lambda
4. **Persistência dos dados** no DynamoDB
5. **Cálculo de features derivadas** (delta_budget_percent, is_night_operation, batch_size, etc.)

## 🔧 Pré-requisitos

### 1. Infraestrutura AWS Implantada

Certifique-se de que a infraestrutura está implantada via Terraform:

```bash
cd terraform
terraform apply
```

Você precisará dos seguintes recursos:
- ✅ Tabela DynamoDB (`logs_pmo_metro`)
- ✅ Função Lambda (`projeto_receive_data`)
- ✅ API Gateway HTTP com endpoint `/logs`

### 2. Obter a URL do API Gateway

Após aplicar o Terraform, obtenha a URL do API Gateway:

```bash
cd terraform
terraform output url_api
```

A saída será algo como:
```
url_api = "https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs"
```

**Importante:** Existem dois API Gateways na conta AWS:
- **`api-projeto-auditoria`** → Este é o correto para a Lambda `receive_data` (rota: `/logs`)
- **`events-api`** → Outro API Gateway (rota: `/events`), usado para outras funcionalidades

Certifique-se de usar a URL do **`api-projeto-auditoria`** com a rota `/logs`:
```
https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs
```

### 3. Configurar Credenciais AWS

Configure suas credenciais AWS no ambiente local:

**Linux/Mac:**
```bash
aws configure
```

**Windows (PowerShell):**
```powershell
aws configure
```

Certifique-se de que o usuário IAM possui permissões para:
- `dynamodb:GetItem`
- `dynamodb:PutItem`
- `dynamodb:Query`
- `dynamodb:Scan`

### 4. Instalar Dependências Node.js

O teste utiliza dependências que já devem estar instaladas na pasta `lambdas/receive_data`. Instale as dependências necessárias:

```bash
cd lambdas/receive_data
npm install
```

Isso instalará:
- `@aws-sdk/client-dynamodb`
- `@aws-sdk/lib-dynamodb`

**Importante:** O teste precisa ser executado a partir da raiz do projeto ou da pasta `src/testes/teste_logs_ingestion` para que os caminhos relativos funcionem corretamente.

## 🚀 Como Executar os Testes

> **Nota sobre Dependências:** O teste utiliza módulos Node.js que estão instalados em `lambdas/receive_data/node_modules`. O Node.js precisa encontrar essas dependências para que o teste funcione. A forma recomendada é executar o teste a partir da raiz do projeto com o `NODE_PATH` configurado, ou garantir que as dependências estejam acessíveis.

### Opção 1: Configurar Variável de Ambiente (Recomendado)

**Linux/Mac:**
```bash
# A partir da raiz do projeto
export NODE_PATH="$(pwd)/lambdas/receive_data/node_modules:${NODE_PATH:-}"
export API_GATEWAY_URL="https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs"
export TABLE_NAME="logs_pmo_metro"
export AWS_REGION="us-east-2"

node src/testes/teste_logs_ingestion/teste-gerador-lambda.js
```

Ou:

```bash
cd src/testes/teste_logs_ingestion
export API_GATEWAY_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com/logs"
export TABLE_NAME="logs_pmo_metro"
export AWS_REGION="us-east-2"

node teste-gerador-lambda.js
```

**Windows (PowerShell):**
```powershell
# A partir da raiz do projeto
$env:NODE_PATH="$PWD\lambdas\receive_data\node_modules;$env:NODE_PATH"
$env:API_GATEWAY_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com/logs"
$env:TABLE_NAME="logs_pmo_metro"
$env:AWS_REGION="us-east-2"

node src/testes/teste_logs_ingestion/teste-gerador-lambda.js
```

Ou:

```powershell
cd src/testes/teste_logs_ingestion
$env:NODE_PATH="$PSScriptRoot\..\..\..\lambdas\receive_data\node_modules;$env:NODE_PATH"
$env:API_GATEWAY_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com/logs"
$env:TABLE_NAME="logs_pmo_metro"
$env:AWS_REGION="us-east-2"

node teste-gerador-lambda.js
```

**Windows (CMD):**
```cmd
REM A partir da raiz do projeto
set NODE_PATH=%CD%\lambdas\receive_data\node_modules;%NODE_PATH%
set API_GATEWAY_URL=https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs
set TABLE_NAME=logs_pmo_metro
set AWS_REGION=us-east-2

node src\testes\teste_logs_ingestion\teste-gerador-lambda.js
```

Ou:

```cmd
cd src\testes\teste_logs_ingestion
set API_GATEWAY_URL=https://xxxxx.execute-api.us-east-2.amazonaws.com/logs
set TABLE_NAME=logs_pmo_metro
set AWS_REGION=us-east-2

node teste-gerador-lambda.js
```

### Opção 2: Editar o Arquivo de Teste

O arquivo já vem com a URL padrão configurada. Se precisar alterar, edite o arquivo `teste-gerador-lambda.js` e modifique as constantes no início:

```javascript
// URL correta: api-projeto-auditoria com rota /logs (configurado no Terraform)
const API_GATEWAY_URL = process.env.API_GATEWAY_URL || 'https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs';
const TABLE_NAME = process.env.TABLE_NAME || 'logs_pmo_metro';
const AWS_REGION = process.env.AWS_REGION || 'us-east-2';
```

**Nota:** A URL padrão já está configurada corretamente no arquivo, mas você pode sobrescrever usando variáveis de ambiente.

## 📊 Testes Executados

O script executa os seguintes testes na ordem:

### Teste 1: Validação do Gerador de Logs ✅
- Verifica se o `MetroLogGenerator` gera logs válidos
- Testa diferentes tipos de eventos (orçamento, cronograma, delete em massa)
- Valida estrutura dos logs gerados

### Teste 2: Envio para Lambda (Caminho Feliz) ✅
- Gera um log de orçamento normal
- Envia para a Lambda via API Gateway
- Verifica resposta HTTP 201 com `log_id` e `timestamp`

### Teste 3: Validação de Schema (Payload Inválido) ✅
- Envia um payload sem campos obrigatórios
- Verifica que a Lambda retorna HTTP 400 com mensagem de erro apropriada

### Teste 4: Verificação de Persistência no DynamoDB ✅
- Envia um log e aguarda 2 segundos
- Busca o item no DynamoDB usando `log_id` e `timestamp`
- Valida estrutura do item (log_id, timestamp, log_data, has_anomalies)
- Verifica que os campos normalizados correspondem ao payload original

### Teste 5: Features Derivadas (Delta Budget) ✅
- Gera um log com alteração de orçamento
- Verifica que `delta_budget_percent` foi calculado corretamente
- Compara valor calculado com valor esperado

### Teste 6: Operação Noturna (Horário Suspeito) ✅
- Gera um log em horário noturno (00h-05h)
- Verifica que `is_night_operation` foi calculado como `true`
- Valida detecção de horário suspeito

### Teste 7: Delete em Massa (Batch Size) ✅
- Gera um log de exclusão em massa
- Verifica que `batch_size` foi calculado corretamente
- Valida campo `entity_type`

## 📝 Saída Esperada

Ao executar com sucesso, você verá algo como:

```
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║      TESTE INTEGRADO: GERADOR + LAMBDA + DYNAMODB        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

📋 CONFIGURAÇÕES:
  • API Gateway URL: https://xxxxx.execute-api.us-east-2.amazonaws.com/logs
  • DynamoDB Table: logs_pmo_metro
  • AWS Region: us-east-2

============================================================
🧪 TESTE 1: Validação do Gerador de Logs
============================================================
  ✓ Log de orçamento gerado corretamente
  ✓ Log de cronograma gerado corretamente
  ✓ Log de delete em massa gerado corretamente
  ✓ Log aleatório gerado corretamente
✅ PASSOU: Validação do Gerador de Logs

[... outros testes ...]

╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║                      RESUMO DOS TESTES                    ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝

📊 Total de testes: 7
✅ Testes que passaram: 7
❌ Testes que falharam: 0

🎉 TODOS OS TESTES PASSARAM!
```

## ⚠️ Troubleshooting

### Erro: "API_GATEWAY_URL não configurada"

**Solução:** Configure a variável de ambiente conforme mostrado acima, ou edite o arquivo diretamente.

### Erro: "UnrecognizedClientException" ou "Access Denied"

**Solução:** Verifique se suas credenciais AWS estão configuradas corretamente:
```bash
aws sts get-caller-identity
```

### Erro: "Item não encontrado no DynamoDB"

**Causas possíveis:**
- A tabela não existe (execute `terraform apply`)
- O nome da tabela está incorreto
- Há um atraso na propagação (o script já aguarda 2 segundos, mas pode precisar de mais)
- A região AWS está incorreta

### Erro: "Status code esperado: 201, recebido: 500"

**Solução:** 
- Verifique os logs da Lambda no CloudWatch
- Certifique-se de que a variável de ambiente `TABLE_NAME` está configurada na Lambda
- Verifique se a Lambda tem permissão para escrever no DynamoDB

### Erro: "Status code esperado: 400, recebido: 200"

**Solução:** A validação de schema pode não estar funcionando. Verifique o código da Lambda em `lambdas/receive_data/index.js`.

### Erro: "Cannot find module '@aws-sdk/client-dynamodb'"

**Solução:** 

1. Instale as dependências na pasta `lambdas/receive_data`:
```bash
cd lambdas/receive_data
npm install
```

2. Execute o teste a partir da raiz do projeto e configure o NODE_PATH para incluir a pasta `lambdas/receive_data`:

**Linux/Mac:**
```bash
export NODE_PATH=$NODE_PATH:$(pwd)/lambdas/receive_data/node_modules
export API_GATEWAY_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com/logs"
node src/testes/teste_logs_ingestion/teste-gerador-lambda.js
```

**Windows (PowerShell):**
```powershell
$env:NODE_PATH="$PWD\lambdas\receive_data\node_modules"
$env:API_GATEWAY_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com/logs"
node src\testes\teste_logs_ingestion\teste-gerador-lambda.js
```

**Alternativa:** Você também pode criar um link simbólico ou copiar `node_modules` para a pasta de testes, mas a solução acima é mais limpa.

## 🔍 Verificação Manual no DynamoDB

Após executar os testes, você pode verificar manualmente os itens no DynamoDB:

**Via AWS Console:**
1. Acesse o console do DynamoDB
2. Selecione a tabela `logs_pmo_metro`
3. Clique em "Explorar itens de tabela"
4. Filtre por `log_id` ou `timestamp` dos testes executados

**Via AWS CLI:**
```bash
aws dynamodb scan \
  --table-name logs_pmo_metro \
  --limit 10 \
  --region us-east-2
```

## 📚 Referências

- [Documentação do MetroLogGenerator](../../../lambdas/receive_data/README_GENERATOR.md)
- [Schema dos Logs](../../../lambdas/schemas/SCHEMA_LOGS.md)
- [Plano do Projeto](../../../../metro.plan.md)

## 🎯 Próximos Passos

Após validar que os testes estão passando:

1. ✅ Gerador de logs funcionando corretamente
2. ✅ Lambda recebendo e processando logs
3. ✅ Dados persistindo no DynamoDB
4. ✅ Features derivadas sendo calculadas

Você pode prosseguir para:
- Testar a Lambda de processamento (`process_data`) que analisa os logs
- Verificar a detecção de anomalias
- Validar o envio de e-mails de alerta

