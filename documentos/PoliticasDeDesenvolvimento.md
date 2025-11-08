<table>
  <tr>
    <td style="text-align: center;">
        <a href= "https://www.metro.sp.gov.br/">
            <img src="img/logo-metrosp.png" alt="Metrô São Paulo" width="150" border="0">
        </a>
    </td>
    <td style="text-align: center;">
                <a href= "https://www.inteli.edu.br/">
            <img src="img/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" width="150" border="0">
        </a>
    </td>
  </tr>
</table>

# Nome do Projeto: MetroHub

## Nome do Grupo: Estação Brigadeiro

## Integrantes:

- <a href="https://www.linkedin.com/in/arthur-bretas/">Arthur Bretas</a>
- <a href="https://www.linkedin.com/in/danielaraujogonncalves/">Daniel Augusto</a>
- <a href="https://www.linkedin.com/in/daviversan/">Davi Versan</a>
- <a href="https://www.linkedin.com/in/anna-riciopo/">Anna Riciopo</a>
- <a href="https://www.linkedin.com/in/andre-lobo-dev/">Andre Lobo</a>
- <a href="https://www.linkedin.com/in/calebe-matias/">Calebe Matias</a>
- <a href="https://www.linkedin.com/in/anacdejesus/">Ana Carolina</a>

# 1. Introdução

Este documento detalha as convenções, padrões e boas práticas de desenvolvimento de software adotadas pelo grupo. O seu objetivo é estabelecer diretrizes claras para a utilização de boas práticas, visando a organização, a qualidade do código e a manutenibilidade do nosso código-fonte. Todos os membros do grupo devem seguir as instruções definidas, facilitando a colaboração e a integração contínua.

# Sumário

- [1. Introdução](#1-introdução)
- [2. Política de Branches](#2-política-de-branches)
  - [2.1 Visão Geral do Fluxo](#21-visão-geral-do-fluxo)
  - [2.2 Estrutura de Branches](#22-estrutura-de-branches)
  - [2.3 Diretrizes de Uso das Branches](#23-diretrizes-de-uso-das-branches)
- [3. Políticas de Commit](#3-políticas-de-commit)
- [4. Política de Push e Pull Requests](#4-política-de-push-e-pull-requests)
- [5. Infraestrutura como Código](#5-infraestrutura-como-código)
- [6. Gestão de Arquivos Sensíveis](#6-gestao-de-arquivos-sensiveis)
- [7. Política de Rollback](#7-política-de-rollback)
- [8. Registro de Variáveis de Ambiente](#8-registro-de-variaveis-de-ambiente)
- [9. Gestão de Processos e Rituais do Grupo](#9-gestão-de-processos-e-rituais-do-grupo)
  - [9.1 Cerimônias da Sprint](#91-cerimônias-da-sprint)
  - [9.2 Reuniões Diárias (Dailies)](#92-reuniões-diárias-dailies)
  - [9.3 Ferramentas e Fluxo de Tarefas](#93-ferramentas-e-fluxo-de-tarefas)
- [10. Referências](#10-referências)

# 2. Política de Branches

## 2.1 Visão Geral do Fluxo
Adotamos um fluxo de trabalho baseado no Gitflow, adaptado ao nosso ciclo de Sprints de duas semanas. Este modelo nos permite manter uma branch (`main`) estritamente controlada e estável para as entregas e avaliações, enquanto o desenvolvimento diário e a integração de novas funcionalidades ocorrem de forma isolada e organizada na branch `develop`.

## 2.2 Estrutura de Branches
Utilizamos duas branches permanentes (`main` e `develop`) e branches temporárias que seguem um padrão de nomenclatura.

**Estrutura Visual:**

    ├── main                     # Código e documentação consolidados referentes à última sprint finalizada
    │   │
    │   └── hotfix/nome-do-hotfix  # Correção urgente aplicada diretamente na branch `main`
    │
    ├── develop                    # Integração contínua das novas funcionalidades e documentação em desenvolvimento
    │   │
    │   ├── feature/nome-da-feature  # Nova funcionalidade sendo desenvolvida
    │   │
    │   ├── feature/outra-feature  # Outra funcionalidade em desenvolvimento
    │   │
    │   ├── docs/nome-da-secao     # Documentação de uma seção específica do projeto
    │   │
    │   ├── docs/outra-secao       # Documentação de outra seção específica do projeto
    │   │
    │   ├── bugfix/nome-do-bug     # Correção não urgente de um bug
    │   │
    │   └── release/versao-x.y.z   # Preparação da versão mais atualizada e estável para lançamento da versão x.y.z

**Branches Permanentes:**

- **`main`**: Branch principal do projeto. Contém o código de produção estável, pronto para a avaliação docente e do parceiro. Esta branch só recebe atualizações ao final da Sprint.
- **`develop`**: Branch principal de desenvolvimento. Ela centraliza todo o trabalho em andamento da Sprint e é a origem para todas as novas tarefas.

**Branches Temporárias (Padrão de Nomenclatura):**

- **`feature/[nome-da-feature]`**: Para desenvolvimento de novas funcionalidades.
- **`bugfix/[nome-do-bug]`**: Para correção de bugs identificados na `develop`.
- **`docs/[nome-da-documentacao]`**: Para criação ou atualização de documentação.
- **`hotfix/[nome-do-hotfix]`**: Para correções críticas na `main` (criada a partir da `main`).
- **`release/[versao]`**: (Opcional) Usada para preparar o lançamento de uma nova versão.

## 2.3 Diretrizes de Uso das Branches

**Criação de Branches de Feature:**
- Cada nova funcionalidade deve ser desenvolvida em uma branch de feature criada a partir da branch `develop`.
- A nomeação das branches de features deve seguir o padrão: `feature/[nome-da-feature]` (e análogos para `bugfix`, `docs`, etc.).

**Integração de Features:**
- Todas as novas funcionalidades devem ser integradas na branch `develop` através de pull requests.

**Proteção da Branch Main:**
- Commits diretos na branch `main` são proibidos. A branch está protegida via regras no GitHub, exigindo Pull Requests com ao menos **duas** revisões aprovadas antes do merge. Push direto foi desabilitado.

**Branches de Hotfix:**
- Branches de hotfix devem ser criadas a partir da branch `main` para corrigir problemas críticos em produção.
- A nomeação das branches de hotfix deve seguir o padrão: `hotfix/[nome-do-hotfix]`.

# 3. Políticas de Commit
Adotamos o padrão **Conventional Commits** para manter um histórico de commits legível, rastreável e que facilite a automação de processos.

As mensagens de commit devem seguir o formato:
`tipo(escopo-opcional): mensagem clara e descritiva`

**Principais Tipos:**

- **`feat`**: Uma nova funcionalidade (equivale a um MINOR em versionamento semântico).
  *(Ex: `feat(api): adicionar endpoint de login`)*
- **`fix`**: Uma correção de bug (equivale a um PATCH).
  *(Ex: `fix(ui): corrigir layout quebrado no mobile`)*
- **`docs`**: Alterações na documentação (README, guias, etc.).
  *(Ex: `docs: atualizar instruções de setup local`)*
- **`style`**: Mudanças que não afetam a lógica do código (linting, formatação, ponto e vírgula).
  *(Ex: `style: aplicar regras do linter no módulo de usuário`)*
- **`refactor`**: Uma mudança de código que não corrige um bug nem adiciona uma funcionalidade.
  *(Ex: `refactor: simplificar lógica do serviço de cálculo`)*
- **`test`**: Adição ou correção de testes (quando aplicável).
  *(Ex: `test: adicionar testes unitários para o controller de login`)*
- **`chore`**: Atualizações de tarefas de build, ferramentas, dependências, etc.
  *(Ex: `chore: atualizar versão do Docker e dependências npm`)*

**Restrições:**
É proibido o uso de emojis nas mensagens de commit. Da mesma forma, evite commits com mensagens vagas como "melhorias", "atualizações", "correção" ou "WIP".

**Importante:**
Realize commits frequentes (diários) e pequenos. Um commit deve representar uma unidade lógica de trabalho, facilitando o rastreamento e a revisão.

# 4. Política de Push e Pull Requests

**Políticas de Push**:
- Não é permitido fazer push direto para a `main` ou `develop`.
- Todas as contribuições devem ser feitas em suas próprias branches (`feature`, `bugfix`, etc.) e submetidas por meio de Pull Requests (PRs).

**Regras de Pull Request (PR)**:
- Todo PR deve ter um título claro e uma descrição que explique *o que* foi feito e *por que*.
- Se o PR resolve uma *task* ou *issue*, ela deve ser linkada na descrição.

**Revisão por Pares (Code Review) e Critérios de Aprovação**:

1.  **PRs para `develop`**:
    - Devem ser revisados e aprovados por, mínimo, **1 (uma)** outra pessoa do grupo.

2.  **PRs para `main`**:
    - Reservados para o fechamento da Sprint (merge de `develop` -> `main`).
    - Devem ser revisados e aprovados por, no mínimo, **2 (duas)** pessoas do grupo.
    - O Scrum Master da Sprint (ou líder técnico designado) é o responsável final por realizar o merge na `main` após as aprovações.

**Critérios para Aprovação de um PR:**
O revisor deve garantir que:
- O código está funcional, foi testado e resolve o problema proposto.
- O código segue as boas práticas e padrões de estilo definidos.
- Não há duplicação desnecessária de código.
- Não foram introduzidos dados sensíveis (senhas, chaves, etc.).
- Após a aprovação e o merge, a branch de origem deve ser excluída.

# 5. Infraestrutura como Código
Para garantir a padronização dos ambientes de desenvolvimento e facilitar o deploy, o uso de Docker é obrigatório.

- Cada aplicação ou serviço deve ter seu próprio `Dockerfile` para a construção da imagem.
- Um arquivo `.dockerignore` deve ser usado para excluir arquivos desnecessários do contexto de build (ex: `.git`, `node_modules`, `.env`).
- Um arquivo `docker-compose.yml` deve estar na raiz do repositório para orquestrar todos os serviços necessários para rodar a aplicação localmente.
- O Docker Compose deve permitir que qualquer membro do grupo suba toda a stack do sistema localmente com um único comando (`docker-compose up`).

# 6. Gestão de Arquivos Sensíveis
É obrigatório o uso de um arquivo `.gitignore` bem configurado na raiz do repositório. **Nunca** commite dados sensíveis (senhas, chaves de API, segredos, tokens) diretamente no repositório. Arquivos de configuração individuais ou de ambiente (como `.env`, `*.local`, `appsettings.Development.json`) devem ser sempre incluídos no `.gitignore`. Toda gestão de segredos em ambiente de produção ou staging deve ser feita através de variáveis de ambiente.

# 7. Política de Rollback
Em caso de um deploy defeituoso na `main` (especialmente em dia de apresentação), o processo de reversão deve ser rápido.

**Passos Mínimos:**
1.  **Identificação:** Identificar rapidamente o commit estável anterior (seja pela tag da release ou pelo histórico da `main`).
2.  **Reversão:** A forma mais segura é usar `git revert` no commit de merge que introduziu o problema na `main`. Isso cria um novo commit que desfaz as mudanças, mantendo o histórico.
3.  **Deploy:** Realizar o deploy da `main` (agora corrigida) imediatamente.
4.  **Comunicação:** Comunicar o grupo, docentes e parceiros sobre a reversão.
5.  **Correção:** O bug deve ser corrigido na `develop` (ou em uma `hotfix`) e passar pelo processo normal de PR antes de tentar um novo merge para a `main`.

# 8. Registro de Variáveis de Ambiente
Obrigatório manter um arquivo `.env.example` documentando todas as variáveis de ambiente exigidas pela aplicação.
O arquivo deve listar todas as keys (sem valores reais/sensíveis) e breve explicação de cada variável.
Todos os membros devem usar esse exemplo para criar seus próprios arquivos `.env` locais.

Exemplo:

    DB_HOST= # Endereço do banco de dados
    DB_USER= # Usuário do banco
    DB_PASS= # Senha do banco (NUNCA commitada)
    SECRET_KEY= # Chave secreta do sistema

# 9. Gestão de Processos e Rituais do Grupo
Para garantir o alinhamento, a comunicação e a agilidade, o grupo adota as seguintes rotinas e cerimônias, baseadas no ciclo de Sprints de duas semanas.

## 9.1 Cerimônias da Sprint
Nosso trabalho é organizado em Sprints de duas semanas, marcadas por cerimônias fixas para planejamento, validação e melhoria contínua.

* **Sprint Planning (Planejamento da Sprint)**
    * **Quando:** Início de cada Sprint.
    * **Objetivo:** Definir as metas da Sprint e selecionar as tarefas do backlog que serão desenvolvidas pelo grupo.

* **Sprint Review (Revisão da Sprint)**
    * **Quando:** Ao final de cada Sprint.
    * **Objetivo:** Apresentar as funcionalidades e o trabalho concluído aos docentes e ao parceiro do projeto, validando as entregas.

* **Sprint Retrospective (Retrospectiva da Sprint)**
    * **Quando:** Logo após a Sprint Review.
    * **Objetivo:** Um espaço para o grupo discutir abertamente os pontos positivos e os pontos a melhorar da Sprint que se encerrou, com foco em otimizar o processo de trabalho.

## 9.2 Reuniões Diárias (Dailies)
As reuniões diárias são nosso principal mecanismo de sincronização.

* **Objetivo:** Alinhar o progresso das atividades, identificar rapidamente quaisquer impedimentos e garantir que todos saibam no que os colegas estão trabalhando.
* **Formato e Duração:**
    * **Frequência:** Todos os dias úteis.
    * **Duração:** Máximo de 15 minutos.
    * **Local:** Realizada preferencialmente de forma presencial, utilizando o quadro de tarefas como apoio visual.
* **Estrutura:** Cada membro responde de forma concisa:
    1.  O que eu fiz ontem?
    2.  O que eu farei hoje?
    3.  Tenho algum impedimento?

## 9.3 Ferramentas e Fluxo de Tarefas
Para manter a clareza e a rastreabilidade, utilizamos as seguintes ferramentas:

* **Canais de Comunicação:** O Slack e/ou WhatsApp são usados para comunicação ágil e discussões do dia a dia.
* **Gestão de Tarefas:** O Trello é a fonte central para o gerenciamento de todas as tarefas.
* **Fluxo de Tarefas (Colunas):** Toda tarefa deve percorrer um fluxo de trabalho claro no quadro:
    1.  **Backlog:** Repositório de todas as tarefas e ideias a serem feitas.
    2.  **Sprint Backlog (A Fazer):** Tarefas selecionadas na Planning para a Sprint atual.
    3.  **Em Andamento (Doing):** Tarefas que estão sendo ativamente trabalhadas.
    4.  **Em Revisão (Review):** Tarefas concluídas que aguardam a revisão de outro membro (base para o PR).
    5.  **Concluído (Done):** Tarefas finalizadas, revisadas e aprovadas.

# 10. Referências
- Conventional Commits: https://www.conventionalcommits.org/en/v1.0.0/
- GitFlow: https://nvie.com/posts/a-successful-git-branching-model/
- Gitihub/iuricode (Padrões de Commit): https://github.com/iuricode/padroes-de-commits
- Docker (documentação oficial): https://docs.docker.com/
- Best Practices for Writing Dockerfiles: https://docs.docker.com/develop/develop-images/dockerfile_best-practices/
- Docker Compose (documentação oficial): https://docs.docker.com/compose/
- .dockerignore Reference: https://docs.docker.com/engine/reference/builder/#dockerignore-file
- .gitignore (documentação oficial): https://git-scm.com/docs/gitignore
- 12 Factor App: Config: https://12factor.net/config
- Dotenv (Exemplo e uso de arquivos .env): https://github.com/motdotla/dotenv#usage
- Best Practices for Rollbacks (Atlassian): https://www.atlassian.com/continuous-delivery/principles/rollback-strategies

