# Documentação de Testes - Simulador de Logs do Miro

## 📋 Objetivo

Este documento descreve o sistema de testes do simulador de logs do Miro, focando na validação da geração correta dos logs que simulam eventos do Miro (criação, atualização, movimento e deleção de cards).

## 🎯 Objetivos dos Testes

1. **Validar a geração de logs**: Garantir que todos os tipos de logs são gerados com estrutura e dados corretos
2. **Verificar consistência de dados**: Assegurar que IDs, timestamps e estruturas seguem padrões esperados
3. **Testar endpoints da API**: Validar que as rotas respondem corretamente e retornam erros apropriados
4. **Validar serviços auxiliares**: Verificar funcionamento do serviço de webhook

## 🏗️ Estrutura de Testes

Os testes estão organizados na pasta `backend/src/__tests__/`:

```
backend/
  src/
    __tests__/
      ├── MiroLogGenerator.test.js    # Testes do gerador de logs (FOCO PRINCIPAL)
      ├── logRoutes.test.js           # Testes das rotas da API
      └── WebhookService.test.js       # Testes do serviço de webhook
```

## 📦 Dependências de Teste

- **Jest**: Framework de testes JavaScript
- **Supertest**: Biblioteca para testar APIs HTTP
- **axios** (mockado): Para testar chamadas HTTP sem fazer requisições reais

## 🧪 Tipos de Testes

### 1. Testes do Gerador de Logs (`MiroLogGenerator.test.js`)

**Foco**: Validação da criação de logs do Miro

#### Testes de Funções Auxiliares

- `generateId()`: Verifica geração de IDs no formato `3458764XXXXXXXXX`
- `generateUserId()`: Verifica geração de User IDs no formato `3074457XXXXXXXXX`
- `getTimestamp()`: Valida geração de timestamps ISO válidos

#### Testes de Geração de Logs

- **`generateCreatedLog()`**:

  - Valida estrutura completa do log de criação
  - Verifica propriedades obrigatórias (event, timestamp, board_id, user_id, item)
  - Valida dados do item (id, type, data, position, geometry)
  - Garante que cada log gerado é único

- **`generateUpdatedLog()`**:

  - Valida estrutura do log de atualização
  - Verifica objeto `changes` com old/new values
  - Valida campos de status e descrição

- **`generateMovedLog()`**:

  - Valida estrutura do log de movimento
  - Verifica posições old e new
  - Garante que as posições são números válidos

- **`generateDeletedLog()`**:
  - Valida estrutura do log de deleção
  - Verifica campos deleted_at e deleted_by

#### Testes de Consistência

- Valida que todos os logs usam o mesmo `board_id` fixo
- Verifica que todos os timestamps são válidos e parseáveis

### 2. Testes das Rotas da API (`logRoutes.test.js`)

**Foco**: Validação dos endpoints HTTP

#### Health Check

- `GET /api/health`: Retorna status ok com timestamp

#### Geração de Logs

- `POST /api/generate-log`:
  - Testa todos os tipos de eventos (created, updated, moved, deleted)
  - Valida resposta de sucesso
  - Testa erro para tipo inválido
  - Testa erro quando eventType não é fornecido

#### Envio de Logs

- `POST /api/send-log`:
  - Valida erro quando webhookUrl não é fornecido
  - Valida erro para tipo de evento inválido

#### Envio em Lote

- `POST /api/send-batch`:
  - Valida erro quando webhookUrl não é fornecido
  - Valida erro quando logs não é um array
  - Valida erro quando logs está vazio

#### Workflow

- `POST /api/simulate-workflow`:
  - Valida erro quando webhookUrl não é fornecido

### 3. Testes do Serviço de Webhook (`WebhookService.test.js`)

**Foco**: Validação do envio de logs para webhooks

- Testa geração de assinatura
- Testa envio bem-sucedido
- Testa retry em caso de falha
- Valida headers HTTP corretos

## 🚀 Como Executar os Testes

### Instalar Dependências

```bash
cd src/miro-log-simulator/backend
npm install
```

### Executar Todos os Testes

```bash
npm test
```

### Executar Testes em Modo Watch (desenvolvimento)

```bash
npm run test:watch
```

### Executar Testes com Cobertura

```bash
npm run test:coverage
```

## 📊 Cobertura de Testes

Os testes cobrem:

- ✅ **100%** das funções do `MiroLogGenerator`
- ✅ **100%** dos tipos de logs (created, updated, moved, deleted)
- ✅ **Principais rotas** da API (health, generate-log, send-log, send-batch, simulate-workflow)
- ✅ **Validações de erro** e casos de borda
- ✅ **Serviço de webhook** (com mocks)

## 🔍 O que os Testes Validam

### Estrutura de Dados

- Presença de todas as propriedades obrigatórias
- Tipos corretos de dados (strings, números, objetos)
- Formato de IDs e timestamps

### Lógica de Negócio

- Geração de IDs únicos
- Timestamps válidos e parseáveis
- Board ID fixo em todos os logs
- Estrutura específica para cada tipo de evento

### API REST

- Status codes corretos (200, 400, 500)
- Mensagens de erro apropriadas
- Validação de parâmetros obrigatórios
- Estrutura de resposta consistente

## 🎯 Foco Principal

O sistema de testes foi desenvolvido com **foco na geração de logs**, que é a funcionalidade core do simulador. Os testes garantem que:

1. Cada tipo de log é gerado corretamente
2. Os dados são consistentes e válidos
3. A estrutura corresponde ao formato esperado do Miro
4. Os logs são únicos e não duplicados

## 🔧 Manutenção

Para adicionar novos testes:

1. Crie arquivo `*.test.js` na pasta `__tests__/`
2. Use a estrutura `describe()` e `test()` do Jest
3. Execute `npm test` para validar
4. Atualize esta documentação se necessário

## 📚 Referências

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
