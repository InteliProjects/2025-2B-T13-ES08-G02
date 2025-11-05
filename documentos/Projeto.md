<Table>
  <tr>
    <td><a href= "https://www.metro.sp.gov.br/"><img src="img/logo-metrosp.png" alt="Centro Paula Souza" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="img/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
    </td>
  </tr>
</table>

# Nome do Projeto: <nome do projeto>

## Nome do Grupo: <nome do grupo>

## Integrantes:

- <a href="https://www.linkedin.com/in/arthur-bretas/">Arthur Bretas</a>
- <a href="https://www.linkedin.com/in/danielaraujogonncalves/">Daniel Augusto</a>
- <a href="https://www.linkedin.com/in/daviversan/">Davi Versan</a>
- <a href="https://www.linkedin.com/in/anna-riciopo/">Anna Riciopo</a>
- <a href="https://www.linkedin.com/in/andre-lobo-dev/">Andre Lobo</a>
- <a href="https://www.linkedin.com/in/calebe-matias/">Calebe Matias</a>
- <a href="https://www.linkedin.com/in/anacdejesus/">Ana Carolina</a>

# Sumário
Incluir Sumário

# Projeto · Módulo 08 – Arquitetura Digital Segura e Tolerante a Falhas

---

# 1. Introdução

## 1.1 Termos e Abreviações
_(Liste e defina siglas, termos técnicos e nomenclaturas utilizadas no projeto.)_

## 1.2 Contexto e Motivação

O Metrô de São Paulo opera um Escritório de Gestão de Portfólio (PMO) responsável por centralizar e monitorar projetos estratégicos através de um ecossistema híbrido composto por ferramentas Microsoft (SharePoint, Power BI, Power Automate) e ferramentas de colaboração (Miro). O sistema atual gerencia mais de 15.000 documentos por projeto, totalizando mais de 50.000 documentos anuais, com foco na gestão do ciclo de vida dos projetos desde a concepção até o monitoramento.

**Problema Identificado:**
A arquitetura atual apresenta vulnerabilidades críticas decorrentes de sua natureza descentralizada e dependência de processos manuais. Os principais "pontos de quebra" incluem: (1) transferência manual de dados do Miro para o SharePoint na criação de Termos de Abertura de Projeto (TAP), (2) incapacidade de leitura automática de cronogramas não padronizados (Excel, Project), forçando relatórios de avanço manuais, e (3) fragmentação do controle de acesso entre SharePoint e Power BI, criando gargalos operacionais e riscos de compliance.

**Motivação para a Solução:**
A evolução para uma arquitetura baseada em GitHub visa eliminar esses pontos de quebra através da automação da transferência de dados, implementação de controle de versão distribuído e centralização da auditoria. A solução proposta permitirá análises preditivas e estratégicas assistidas por IA, transformando o PMO de um sistema reativo para um sistema proativo capaz de simular portfólios e calcular probabilidades de benefícios em tempo real.

## 1.3 Objetivo

### Objetivo Geral
Desenvolver uma arquitetura digital segura e tolerante a falhas para o Escritório de Gestão de Portfólio (PMO) do Metrô de São Paulo, migrando do ecossistema atual (SharePoint + Miro) para uma solução baseada em GitHub, com integração de IA para automação de processos e análises preditivas.

### Objetivos Específicos

1. **Eliminar Pontos de Quebra Operacionais**
   - Automatizar a transferência de dados do Miro para o SharePoint na criação de TAPs
   - Implementar capacidade de leitura e interpretação de cronogramas não padronizados
   - Reduzir a dependência de processos manuais de 80% para menos de 20%

2. **Implementar Controle de Versão e Rastreabilidade**
   - Migrar para sistema de controle de versão distribuído (GitHub)
   - Estabelecer auditoria centralizada com histórico completo de alterações
   - Garantir rastreabilidade de 100% das modificações em documentos estratégicos

3. **Fortalecer Segurança e Controle de Acesso**
   - Implementar autenticação robusta e provisionamento automático de permissões
   - Reduzir taxa de acessos indevidos de 15% para menos de 1%
   - Centralizar gestão de segurança com logs unificados

4. **Habilitar Análises Preditivas e Estratégicas**
   - Desenvolver base de dados unificada conectando benefícios estratégicos ao avanço operacional
   - Implementar IA para simulação de portfólios e cálculo de probabilidades de benefícios
   - Reduzir tempo de análise estratégica de horas/dias para segundos

5. **Melhorar Usabilidade e Eficiência Operacional**
   - Reduzir tempo de provisionamento de projetos de horas para minutos
   - Transformar líderes de projeto de "digitadores" para "validadores" de relatórios automatizados
   - Implementar interface de consulta em linguagem natural para análises on-demand

---

# 2. Descrição do Sistema Atual

## 2.1 Visão Geral e Contexto de Negócio

&emsp;O sistema atual, sob a ótica de negócio, é um PMO (Escritório de Gestão de Portfólio) que visa centralizar e monitorar projetos estratégicos. Sob a ótica arquitetural, é um ecossistema híbrido composto por ferramentas Microsoft (SharePoint, Power BI, Power Automate) e ferramentas de colaboração (Miro).

&emsp;Seus pontos fortes são a centralização de registros (SharePoint) e a capacidade de monitoramento visual (Power BI). A principal oportunidade de melhoria é a alta dependência de processos manuais para conectar essas ferramentas, criando "pontos de quebra" no fluxo de informação.

### Business Drivers e Finalidade Baseada em Dados

&emsp;O sistema atua no setor de Transporte Metropolitano e Gestão de Infraestrutura e Operações, com foco na gestão interna do portfólio de projetos do Metrô. Sua finalidade principal é agregar valor através da centralização do registro formal dos projetos (Termos de Abertura de Projeto - TAP) no SharePoint, permitindo um monitoramento unificado. A plataforma utiliza o Power BI para fornecer dashboards de acompanhamento da evolução física e financeira, e o Miro para a fase inicial de colaboração visual nos Mapas de Benefício. O sistema inclui até um BI específico ("Energia Organizacional") focado em monitorar quem está com preenchimentos atrasados, numa tentativa de garantir a aderência ao processo.

&emsp;O sistema suporta o fluxo de vida da gestão de projetos, desde a concepção até o monitoramento, mas é marcado por fluxos críticos com "pontos de quebra". Estes são:

<br/>
<div align="center">
  <sub>Figura 2.1.1 - Fluxo Atual do Sistema </sub>
  <img src="img/Secao2/FluxoAtual.png" width="100%" />
  <sup>Fonte: Material produzido pelos autores (2025)</sup>
</div>
<br/>

1. **Registro de novas initiatives**: O fluxo se inicia com a coleta de dados via Forms.

2. **Priorização de iniciativas**: As iniciativas são então priorizadas usando Excel, cujos dados alimentam a centralização no SharePoint.

3. **Mapa de benefícios**: Os projetos aprovados seguem para o detalhamento no Miro. Aqui ocorre o primeiro "ponto de quebra". Aqui, é apresentada uma **vulnerabilidade alta**, as informações do Miro são um PDF estático ("uma foto") e precisam ser transferidas manualmente ("na mão") para o SharePoint para a criação do TAP.

4. **Apoio no relatório de andamento do projeto**: Esta etapa (monitoramento mensal) representa uma **vulnerabilidade alta**. Como resultado da etapa 6, o sistema não consegue ler os cronogramas, forçando que o reporte de avanço (previsto vs. realizado) seja feito "na mão".

5. **Aprovação do TAP**: Esta etapa utiliza o Power Automate para alimentar a "Centralização da comunicação" (Teams) e validar os dados no SharePoint.

6. **Construção de cronogramas**: Esta etapa é uma **vulnerabilidade alta**. As equipes constroem seus cronogramas em ferramentas não padronizadas (Excel, Project) e apenas anexam os arquivos ao SharePoint.

7. **Consumo da Informação (Resultados)**: O SharePoint, como repositório central, alimenta a etapa final, que inclui "Indicadores de desempenho" (Power BI), "Apresentações mensais e anuais" (PowerPoint) e "Relatórios mensais e anuais" (Word).

&emsp;Em termos de volumes operacionais, o sistema gerencia uma carga documental estimada em mais de 15.000 documentos por projeto, totalizando mais de 50.000 documentos por ano. A vulnerabilidade aqui não é o armazenamento, mas a natureza não estruturada desses dados (PDFs, múltiplos formatos de cronogramas) e a alta frequência de entradas manuais (reportes mensais), que resultam em falhas operacionais, como o atraso frequente no preenchimento.

&emsp;Consequentemente, a estratégia de crescimento esperada para o sistema está focada em eliminar esses "pontos de quebra". Isso exige a automação da transferência de dados do Miro para o SharePoint (geração do TAP) e, crucialmente, o desenvolvimento da capacidade de leitura e interpretação dos cronogramas não padronizados para, enfim, automatizar o reporte de avanço mensal.

---

## 2.2 Riscos e Oportunidades

Nesta seção descrevemos os principais riscos e oportunidades do projeto para o Metrô-SP. O ponto de partida é o fluxo atual de ferramentas (Forms, Excel, SharePoint/Lists, Teams, Power Automate, Power BI, Miro e Copilot) e a visão futura com uma pipeline de integração entre SharePoint e GitHub para versionamento com branches, commits e GitFlow, usando a IA do GitHub e do ecossistema Microsoft apenas como serviço.

A gestão considera práticas reconhecidas de gestão de riscos e avaliação contínua: identificar, analisar, priorizar, tratar e monitorar. Para níveis de serviço, usamos a linguagem SLI, SLO e SLA com acompanhamento de orçamento de erro (ou seja, o limite máximo de erros ou indisponibilidade permitido em um período, conforme práticas de SRE).

---


### Matriz de risco (qualitativa 3×5)

A matriz abaixo mostra a avaliação qualitativa dos riscos que identificamos durante o planejamento e discussões durante os DEVs. A Probabilidade varia de 1 (baixa) a 3 (alta) e o Impacto varia de 1 (baixo) a 5 (alto). O nível de risco é a combinação desses dois e a coloração indica severidade crescente.

![Matriz de Risco](img/risk_matrix_reduced.png)

Legenda dos itens da matriz:

1. Segredos expostos (R7): risco de vazamento de tokens e senhas em repositórios ou pipelines.
2. Exposição de dados (R1): acesso indevido a dados sensíveis no SharePoint ou no GitHub.
3. Commit sem revisão (R6): alterações diretas em branches principais sem revisão por pares.
4. Sincronização inconsistente (R3): falhas ou atrasos na integração SharePoint ↔ GitHub.
5. Desempenho lento (R14): degradação de desempenho da pipeline.
6. Vazamento via Copilots (R2): exposição de informações por uso inadequado de assistentes de IA.
7. Limitação de taxa e cotas (R4): impacto das restrições e do controle de taxa nas APIs do Graph/SharePoint.
8. Lista grande (R5): listas no SharePoint ultrapassando limites de visualização e consulta.
9. Logs indisponíveis (R8): ausência de registros de execução ou auditoria quando necessários.
10. Outros riscos (R15): espaço reservado para riscos residuais ou novos ainda não classificados.
11. LGPD (R9): tratamento inadequado de dados pessoais e não conformidade legal.
12. Atrasos na replicação (R10): tempo excessivo entre mudanças no SharePoint e registro no GitHub.
13. Relatórios desatualizados (R11): dashboards e relatórios sem atualização no Power BI.
14. Indisponibilidade Microsoft 365 (R12): incidentes externos que afetam os serviços.
15. Falha de backup (R13): problemas que impedem restauração confiável dos dados.

### A. Riscos ligados ao sistema (técnico, de negócio e de compliance/lei)

Segurança e privacidade: os itens R1, R2, R7 e R9 pedem controles como auditoria centralizada, rótulos de sensibilidade, menor privilégio no SharePoint e Teams, varredura de segredos no GitHub e configuração segura dos Copilots para manter dados dentro dos limites corporativos. A aderência à legislação de proteção de dados orienta políticas e registros de tratamento.

Governança de código e rastreabilidade: os itens R6 e R8 exigem proteção de branches, revisões obrigatórias, verificações de status, commits assinados e aumento do período de retenção de artefatos e logs do GitHub. Registros de auditoria da organização devem ser coletados periodicamente.

Limites e disponibilidade de plataformas: os itens R3, R4, R5 e R12 pedem uso de notificações de mudança do Graph com repetição e backoff, paginação e indexação para contornar limites de consulta, atenção ao limite de 5.000 itens em listas e acompanhamento da saúde dos serviços Microsoft 365 para gerir incidentes.

### B. Oportunidades de melhoria dos SLAs

Evidenciar sucesso e falha: a própria execução no GitHub Actions registra status, duração e logs, permitindo medir taxa de sucesso, falha e novas tentativas. Os logs de auditoria do GitHub e do Microsoft Purview mostram quem alterou o quê e quando.

Evidenciar disponibilidade e incidentes: a definição de SLO de disponibilidade da pipeline, com orçamento de erro e ritmo de consumo, permite pausar mudanças quando a estabilidade está em risco. Incidentes devem ser registrados com referência ao histórico de saúde do Microsoft 365.

Evidenciar desempenho e atualização de relatórios: o histórico de atualização do Power BI ajuda a acompanhar o frescor dos dados e disparar alertas sempre que o limite configurado for ultrapassado. Quando necessário, o refresh pode ser acionado por automação.

Aumentar tolerância a falhas: empregar idempotência por chave natural (item e versão), fila de mensagens para falhas, reprocesso automático de execuções e estratégias anti–throttling com paginação e backoff exponencial.

---

## Conclusão

Com a matriz 3×5, cada quadrado recebe um risco concreto e rastreável, facilitando a priorização e a comunicação. Os riscos mais críticos concentram-se em confidencialidade, governança de mudanças e limites de plataforma. As oportunidades de melhoria se apoiam em métricas claras de serviço, trilhas de auditoria integradas e automações de reprocesso. A proposta SharePoint ↔ GitHub, com uso responsável de IA, cria uma base objetiva para reduzir risco residual e melhorar continuamente a confiabilidade do portfólio do Metrô.

---

# 3. Visão de Modelo Comportamental (Simulação do Sistema Atual)

Esta seção apresenta a modelagem comportamental do sistema atual do PMO do Metrô-SP, focando na simulação de cenários críticos relacionados aos Requisitos Não Funcionais de **Segurança** e **Rastreabilidade**. A análise visa quantificar as vulnerabilidades identificadas na arquitetura atual (SharePoint + Miro) através de experimentos controlados que reproduzem condições operacionais reais, fornecendo evidências empíricas para justificar a migração para a nova arquitetura baseada em GitHub. Os resultados obtidos estabelecerão métricas basais que demonstrarão objetivamente a necessidade de evolução arquitetural e os benefícios esperados da nova solução.

---

## 3.1 Estrutura Estática do Modelo

### 3.1.1 RNFs Selecionados para Simulação

Com base na análise das vulnerabilidades identificadas no sistema atual, foram selecionados dois Requisitos Não Funcionais críticos para simulação:

| RNF | Descrição | Motivo de Escolha |
|:---|:---|:---|
| **Segurança** | Controle de acesso, integridade e proteção contra manipulação indevida de dados em ambientes colaborativos | O SharePoint atual permite que usuários internos e externos compartilhem ou alterem arquivos sem auditoria centralizada, expondo dados sensíveis do portfólio estratégico |
| **Rastreabilidade** | Capacidade de identificar e auditar modificações, versões e histórico de alterações nos documentos | O alto volume de documentos (15k+) e a ausência de logs unificados tornam difícil rastrear alterações, comprometendo a confiabilidade dos dados |

### 3.1.2 Elementos do Sistema Envolvidos nos RNFs

#### RNF 1 – Segurança

**Elementos simulados:**
- **SharePoint**: Repositório principal dos documentos do portfólio estratégico
- **Miro**: Plataforma colaborativa para criação e edição de mapas de benefícios
- **Personas de usuário**:
  - Persona interna (autorizada): Colaborador do PMO com acesso legítimo
  - Persona interna maliciosa: Colaborador com credenciais válidas, mas com más intenções
  - Persona externa (não autorizada): Agente externo com acesso indevido via link público
- **Sistema de autenticação**: Define níveis de permissão (read/write/admin)
- **Logs de auditoria**: Registros de ações (edições, deleções, uploads, etc.)

**Falhas a serem simuladas:**
- Alteração ou exclusão de dados por usuário não autorizado (link público do SharePoint)
- Upload de arquivos com malware por uma persona interna maliciosa
- Ausência de alerta e rastreamento sobre ações indevidas

#### RNF 2 – Rastreabilidade

**Elementos simulados:**
- **SharePoint (versões e listas)**: Onde ocorrem as atualizações e substituições de arquivos
- **Miro**: Onde são criados artefatos de projeto (mapas de benefícios)
- **Gestor de Portfólio**: Pessoa que precisa verificar histórico de mudanças
- **Logs e histórico de versões**: Registram (ou deveriam registrar) alterações
- **Usuários colaboradores**: Vários membros atualizando documentos simultaneamente

**Falhas a serem simuladas:**
- Alterações em arquivos sem registro de histórico (sobrescrita direta)
- Descentralização de logs (parte no Miro, parte no SharePoint)
- Dificuldade de auditoria devido ao volume de arquivos (>15 mil)

### 3.1.3 Estrutura e Conexões entre os Elementos

**Modelo "AS-IS" (situação atual simulada):**

```
Funcionário → cria/edita → Miro → exporta dados → SharePoint → pipeline manual → PMO/Líder de Projeto
```

**Descrição da arquitetura simulada:**
O funcionário cria documentos no Miro, exporta-os manualmente para o SharePoint e o PMO realiza o controle de versões. Não há sincronização automática, o que gera riscos de inconsistência e falhas de rastreabilidade.

### 3.1.4 Parâmetros da Simulação

| Parâmetro | Descrição | Tipo | Unidade |
|:---|:---|:---|:---|
| Nº de usuários simultâneos | Quantidade de pessoas acessando SharePoint e Miro ao mesmo tempo | Inteiro | usuários |
| Taxa de acessos indevidos | % de acessos que não possuem permissão adequada | Float | % |
| Taxa de logs ausentes | % de operações sem registro no histórico | Float | % |
| Tempo médio de auditoria | Tempo necessário para identificar uma alteração | Float | segundos |
| Taxa de propagação de erros | % de documentos exportados com inconsistências | Float | % |
| Taxa de upload malicioso | % de arquivos nocivos enviados com sucesso | Float | % |

---

## 3.2 Modelagem Comportamental e Simulação dos RNFs

### 3.2.1 Cenários de Simulação Definidos

#### Cenário 1: Teste de Segurança - Acesso Indevido
**Objetivo:** Simular tentativas de acesso não autorizado ao sistema atual
**Parâmetros simulados:**
- 50 usuários simultâneos (mix de internos e externos)
- Taxa de acessos indevidos: 15% (simulando links públicos compartilhados)
- Taxa de upload malicioso: 5% (simulando tentativas de inserção de malware)

**Cenários específicos:**
1. **Acesso via link público**: Simulação de compartilhamento acidental de documentos sensíveis
2. **Insider threat**: Simulação de colaborador interno com credenciais válidas tentando acesso indevido
3. **Upload malicioso**: Simulação de tentativas de inserção de arquivos nocivos

#### Cenário 2: Teste de Rastreabilidade - Auditoria de Alterações
**Objetivo:** Simular a dificuldade de rastrear alterações no sistema atual
**Parâmetros simulados:**
- 30 usuários colaboradores simultâneos
- Taxa de logs ausentes: 25% (simulando operações sem registro)
- Tempo médio de auditoria: 45 minutos (tempo real para identificar alterações)

**Cenários específicos:**
1. **Sobrescrita de arquivos**: Simulação de substituição de documentos sem versionamento
2. **Alterações descentralizadas**: Simulação de mudanças simultâneas no Miro e SharePoint
3. **Volume de auditoria**: Simulação de busca por alterações em 15.000+ documentos

### 3.2.2 Níveis de Simulação e Foco das Melhorias

| RNF | Nível | Descrição | Resultado Esperado |
|:---|:---|:---|:---|
| **Segurança** | N1 (atual) | SharePoint com permissões padrão e links públicos | Alta vulnerabilidade e falta de rastreamento |
| **Segurança** | N2 (proposto) | GitHub com controle de branches, histórico e autenticação Git | Detecção automática de alterações e maior controle de permissões |
| **Rastreabilidade** | N1 (atual) | Histórico de versões parcial e descentralizado | Dificuldade de auditar e validar dados |
| **Rastreabilidade** | N2 (proposto) | Histórico consolidado no GitHub com commits versionados e Copilot para consultas | Rastreabilidade total e auditoria automatizada |

### 3.2.3 Dados e Evidências da Simulação

*Esta seção será preenchida após a execução dos testes de simulação na próxima fase do projeto.*

**Indicadores a serem medidos:**

| RNF | Indicador | Interpretação |
|:---|:---|:---|
| **Segurança** | Taxa de acessos indevidos detectados | Mostra a vulnerabilidade da arquitetura atual |
| **Segurança** | Tempo médio de resposta a incidentes | Mede agilidade de detecção e bloqueio |
| **Rastreabilidade** | Taxa de logs ausentes | Evidencia falhas no controle de histórico |
| **Rastreabilidade** | Tempo médio de auditoria | Mede esforço humano para rastrear alterações |
| **Rastreabilidade** | Nº médio de versões válidas por documento | Mostra consistência do versionamento |

**Metodologia de coleta:**
- Simulação de cenários críticos usando ferramentas de teste automatizado
- Medição de métricas de performance e segurança
- Análise comparativa entre sistema atual (AS-IS) e sistema proposto (TO-BE)

---

## 3.3 Consolidação dos Resultados da Simulação

### 3.3.1 Análise Integrada dos Resultados

*Esta seção será preenchida após a execução e análise dos testes de simulação.*

**Estrutura da análise a ser realizada:**

#### 3.3.1.1 Principais Achados Esperados
- **Vulnerabilidades de Segurança**: Identificação de pontos críticos no controle de acesso atual
- **Gaps de Rastreabilidade**: Quantificação das falhas no histórico de alterações
- **Impacto Operacional**: Medição do tempo e esforço humano necessários para auditoria

#### 3.3.1.2 Comparação AS-IS vs TO-BE
- **Métricas de Segurança**: Comparação entre detecção de acessos indevidos
- **Métricas de Rastreabilidade**: Comparação entre tempo de auditoria e completude dos logs
- **Métricas de Usabilidade**: Comparação entre esforço humano necessário

#### 3.3.1.3 Implicações para a Arquitetura do Sistema
- **Justificativas Técnicas**: Evidências que suportam a migração para GitHub
- **Benefícios Quantificados**: Redução de tempo e esforço operacional
- **Riscos Mitigados**: Vulnerabilidades que serão eliminadas na nova arquitetura

### 3.3.2 Evidências e Métricas de Validação

**Métricas de Segurança a serem validadas:**
- Taxa de detecção de acessos indevidos: Meta > 95%
- Tempo de resposta a incidentes: Meta < 5 minutos
- Taxa de uploads maliciosos bloqueados: Meta > 99%

**Métricas de Rastreabilidade a serem validadas:**
- Taxa de logs ausentes: Meta < 1%
- Tempo médio de auditoria: Meta < 2 minutos
- Consistência de versionamento: Meta > 98%

### 3.3.3 Recomendações Arquiteturais

*As recomendações serão baseadas nos resultados da simulação e orientarão a especificação da nova arquitetura.*

**Áreas de foco para recomendações:**
1. **Controle de Acesso**: Implementação de autenticação robusta e auditoria centralizada
2. **Versionamento**: Migração para sistema de controle de versão distribuído
3. **Automação**: Redução de processos manuais através de pipelines automatizados
4. **Monitoramento**: Implementação de alertas e métricas em tempo real

---

# 4. Arquitetura do Sistema Novo – Especificação de Requisitos

Esta seção descreve a **evolução do sistema** a partir da análise do estado atual, detalhando os **requisitos funcionais e não funcionais** (com base nas normas ISO/IEC 25010 e ISO/IEC 10746).  
O objetivo é evidenciar as melhorias esperadas no sistema novo, considerando **usabilidade, desempenho, segurança, confiabilidade e tolerância a falhas**.

---

## 4.1 Requisitos Não Funcionais do Sistema Novo

O mapeamento dos RNFs foi realizado a partir da análise do sistema atual (AS-IS), onde a gestão do portfólio estratégico depende de uma arquitetura descentralizada. O planejamento estratégico (Mapas de Benefícios) é feito em ferramentas visuais (ex: Miro), enquanto a execução e o monitoramento (cronogramas, TAPs, relatórios) ocorrem em listas do SharePoint, planilhas (Excel) e arquivos de projeto. A conexão entre essas esferas é majoritariamente manual, gerando diversas vulnerabilidades.

### Requisitos vulneráveis no sistema atual:

Com base na análise dos relatórios e transcrições o sistema atual apresenta diversas vulnerabilidades de requisitos não funcionais, decorrentes de sua arquitetura descentralizada (Miro + SharePoint + Power BI) e baseada em processos manuais:

1. **Rastreabilidade**: A hierarquia de valor (Programa → Benefícios) é definida em um ambiente visual (Miro) , mas o resultado é um artefato estático (uma "foto" ou PDF) que não é sincronizado com o SharePoint. Alterações no Miro não são refletidas, e, mais importante, as atualizações de progresso inseridas no SharePoint não são validadas contra os benefícios e metas originais definidos no Miro. A análise de alinhamento é manual, reativa e baseada na "esperança".

2. **Integridade(Segurança de dados)**: Os dados inseridos nas listas do SharePoint (como o Termo de Abertura do Projeto - TAP , ou os relatórios de status mensais ) podem ser alterados diretamente pelos usuários com permissão de edição, sem um fluxo formal de aprovação. Isso cria um risco de integridade, onde dados críticos podem ser modificados (intencionalmente ou por acidente) sem validação de um líder ou do PMO.

3. **Interoperabilidade**: O sistema não possui capacidade de ler ou interpretar arquivos não padronizados. Como a gestão de cronogramas é livre (Excel, Project, etc.), o sistema não consegue extrair dados de avanço (previsto vs. realizado) das fontes originais, dependendo que os líderes de projeto insiram manualmente esses números em listas do SharePoint.

4. **Integridade e Consistência dos Dados**: Como consequência da falta de interoperabilidade, os dados de status de projeto são inseridos manualmente. Isso cria um risco de inconsistência, onde o relatório de status (no SharePoint) pode não refletir a realidade do arquivo de cronograma, levando a decisões baseadas em dados defasados ou incorretos.

5. **Usabilidade e Eficiência**: A arquitetura atual impõe uma alta carga de trabalho manual e repetitivo aos usuários (PMO e Líderes de Projeto), como a redigitação de dados do Mapa de Benefícios para o Termo de Abertura do Projeto (TAP) e o preenchimento manual de relatórios de status mensais.

6. **Disponibilidade da Informação**: A informação estratégica (ex: "Qual a probabilidade deste benefício ser atingido?") não está disponível em tempo real, dependendo de análises e consolidações manuais trabalhosas.


### Seleção dos RNFs críticos (2 a 4): 

Com base nas vulnerabilidades listadas e no objetivo de negócio (evoluir para uma gestão de portfólio assistida por IA), dois RNFs foram selecionados como o foco crítico do projeto:

- **Rastreabilidade**: É o pilar estratégico. O business driver central é habilitar uma IA que "mapeia o progresso do projeto" e "se o projeto está de acordo com o que foi pré-definido no Miro". Para isso, a arquitetura precisa garantir (A) que os dados do Mapa de Benefícios sejam exportados/sincronizados e estruturados no SharePoint e (B) que a IA consiga ler os dados de progresso (também no SharePoint) para compará-los com as metas originais.


- **Segurança** É o pilar da confiabilidade. Se a IA vai tomar decisões e fazer análises preditivas com base nos dados do SharePoint, esses dados devem ser 100% confiáveis. O driver é garantir que as informações inseridas (especialmente alterações no TAP ou no status mensal) sejam validadas. Portanto, um RNF de "aprovação de alterações" (Segurança via workflow) é crítico para garantir a integridade dos dados que alimentarão a IA.

---

## 4.2 Justificativas e Melhorias Esperadas

A nova arquitetura (TO-BE) é projetada para endereçar diretamente as vulnerabilidades dos três RNFs críticos selecionados.

Controle de riscos e mitigação:

**Rastreabilidade**: A nova arquitetura implementará um conector de dados (Miro → SharePoint) e um agente de IA (SharePoint → Análise). Primeiro, o Mapa de Benefícios, ao ser concluído no Miro, terá seus dados automaticamente exportados e estruturados nas listas do SharePoint, gerando o TAP. Segundo, uma IA lerá continuamente os dados de progresso inseridos no SharePoint e os comparará com as metas originais (agora no SharePoint), gerando alertas de desalinhamento.

- Risco Mitigado: Corrige a quebra de consistência entre o planejado e o executado. Mitiga o risco de projetos desalinhados com a estratégia, pois o desalinhamento será detectado proativamente pela IA, não manualmente meses depois.

- Melhorias em usabilidade e experiência:A experiência do PMO muda de "análise reativa" (ter que "caçar" problemas) para "gestão proativa" (receber alertas da IA). A exportação automática do Miro economiza o tempo de digitação manual do TAP.

**Segurança (Integridade de Dados)**:A nova arquitetura implementará fluxos de aprovação (Workflows) via Power Automate para alterações em dados críticos nas listas do SharePoint.

- Risco Mitigado: Corrige o risco de dados incorretos ou não validados. Qualquer alteração em um campo-chave (ex: "Benefício Esperado" no TAP, "Data de Conclusão") exigirá a aprovação formal de um Líder de Projeto ou do PMO antes de ser efetivada. Isso garante a integridade e a auditabilidade dos dados que alimentarão a IA.

- Melhorias em usabilidade e experiência:A experiência do Líder de Projeto muda de "edição livre" para "processo estruturado". Embora adicione um passo (aprovação), isso aumenta a confiança de toda a gestão nos relatórios e dashboards, pois eles passam a ser fontes de informação formalmente valizadas.




### Indicadores e evidências de melhoria:



| RNF Crítico | Indicador de Melhoria | Sistema Atual (AS-IS) | Sistema Novo (TO-BE) |
| :--- | :--- | :--- | :--- |
| **Rastreabilidade** | Tempo para detectar desalinhamento entre o progresso do projeto e o Mapa de Benefícios. | Semanas/Meses. (Detectado manualmente em balanços semestrais). | Tempo Real / Diário. (Monitoramento contínuo pela IA). |
| **Segurança** | Nível de Integridade dos Dados de Status do Projeto. |Baixo. (Campos 100% editáveis, sem trilha de auditoria de aprovação). | Alto. (Campos críticos 100% auditáveis, com aprovação formal via workflow).|






---

## 4.3 Consolidação dos Requisitos e Diretrizes para a Nova Arquitetatura

A análise das seções 4.1 e 4.2 consolida que a nova arquitetura será norteada por duas diretrizes principais, que corrigem as vulnerabilidades centrais de Rastreabilidade e Segurança (Integridade) do sistema atual.

1.  **Diretriz 1: Implementação de um Pipeline de Dados Estruturado (Rastreabilidade)**
    A nova arquitetura deve abandonar o modelo de artefatos estáticos (PDFs) e implementar um fluxo de dados contínuo. Isso exige:
    * **Conectores de Ingestão:** Mecanismos (via API ou automação) para extrair e estruturar os dados do Mapa de Benefícios (Miro) e do Termo de Abertura (TAP) diretamente para as listas centrais (SharePoint).
    * **Fundação de IA:** Criar um modelo de dados unificado que permita à IA cruzar as metas estratégicas (do Miro/TAP) com os dados de progresso operacional (inseridos no SharePoint). Esta é a base para que a IA possa "mapear o progresso" e "verificar se o mapa de benefício está sendo atingido".

2.  **Diretriz 2: Adoção de Workflows de Validação (Segurança/Integridade)**
    A nova arquitetura deve garantir a confiabilidade dos dados que alimentam a IA. Para isso, o sistema deve migrar de "edição direta" para "alteração controlada".
    * **Gate de Aprovação:** Nenhuma alteração em campos críticos (ex: status do TAP, avanço financeiro, datas de entrega) será efetivada diretamente.
    * **Fluxo de Validação:** Toda alteração deve disparar um fluxo de aprovação formal (seja via Power Automate ou, como será simulado, via um conceito de *Pull Request* no GitHub) que exige a validação de um responsável (Líder ou PMO) antes do *merge* (efetivação) da mudança na base de dados. Isso garante a integridade e cria uma trilha de auditoria completa.

Estas duas diretrizes são os requisitos fundamentais para que a solução evolua de um repositório passivo para um sistema de gestão ativo e preditivo.

---

# 5. Avaliação dos Mecanismos Utilizados no Sistema Atual (Diagnóstico ATAM)

Esta seção detalha os **mecanismos e componentes arquiteturais** do sistema atual que justificam as **limitações e vulnerabilidades** observadas nos RNFs.
O objetivo é compreender **as causas dos defeitos** e construir a base para propor **táticas e soluções evolutivas**.

---

## 5.1 Revisão do Mapa de RNFs e Vulnerabilidades

A seguir, consolidamos os dois RNFs críticos selecionados, detalhando as transações e os controles (ou ausência deles) no sistema atual, conforme a metodologia ATAM.

---

### RNF Crítico 1: Rastreabilidade

**Vulnerabilidade:** Quebra de sincronia entre o "planejado" (Miro) e o "executado" (SharePoint), tornando impossível para o sistema (e para a IA) analisar o alinhamento do projeto aos seus benefícios estratégicos.

* **A. Entrada:**
    * Transações de planejamento (criação de Mapas de Benefício no Miro).
    * Transações de execução (atualizações de status de projeto, avanço físico/financeiro inseridos "na mão" nas listas do SharePoint).
    * Consultas gerenciais (tentativas de correlacionar o status com o benefício).

* **B. Saída:**
    * *Transações Corretas:* N/A (o sistema não possui um mecanismo para criar essa saída).
    * *Transações Inadequadas:* A saída do sistema é a própria vulnerabilidade: dois conjuntos de dados paralelos, estáticos e dessincronizados (o PDF do Miro e as listas do SharePoint). Não há um registro sistêmico que aponte o desalinhamento.

* **C. Controle do RNF:**
    * **Manual.** Não existe controle sistêmico. O controle é 100% humano, reativo e realizado esporadicamente (ex: balanços semestrais), onde os gestores devem comparar manualmente o PDF estático do Miro com os dados atuais do SharePoint para verificar se a "esperança" de atingir o benefício ainda é válida.

---

### RNF Crítico 2: Segurança (Integridade de Dados)

**Vulnerabilidade:** Alterações diretas em campos críticos (status, datas, valores) nas listas do SharePoint sem um fluxo de aprovação formal, comprometendo a confiabilidade e a auditabilidade dos dados que alimentarão a IA.

* **A. Entrada:**
    * Total de transações de edição de dados nas listas do SharePoint (ex: um usuário alterando o valor de um campo em um TAP ou em um relatório de status mensal).
    * Isso inclui tanto alterações válidas e corretas quanto alterações inválidas (acidentais, incorretas ou não autorizadas).

* **B. Saída:**
    * *Transações Corretas (Validadas):* O sistema não as diferencia.
    * *Transações Inadequadas (Não-Validadas):* Alterações acidentais, incorretas ou não autorizadas que são salvas e efetivadas diretamente no banco de dados (lista) no momento em que o usuário clica em "Salvar".

* **C. Controle do RNF:**
    * **Inexistente (para Integridade) / Parcial (para Acesso).** O sistema atual controla apenas o *Acesso* (quem pode editar), mas não a *Integridade* (se a edição requer aprovação). Se um usuário tem permissão de edição no SharePoint, ele pode salvar dados incorretos sem qualquer validação sistêmica (workflow). O único controle é o histórico de versão do item da lista (se ativado), que é uma ferramenta de auditoria *reativa*, e não um mecanismo de controle *proativo*.

---

## 5.2 Táticas Arquiteturais e Componentes Adotados
### RNF Crítico 1: Rastreabilidade
**A. Indicar como monitorar o RNF (Monitoramento)**

**Sistemicamente:** Não existe componente sistêmico para monitorar este RNF. O sistema não possui um mecanismo para comparar ativamente os dados do Miro com os dados do SharePoint e, portanto, não pode monitorar o nível de (des)sincronia.

**Manualmente:** O monitoramento é 100% humano, reativo e baseado em artefatos. Os componentes de software usados para subsidiar esse monitoramento manual são:

* **Miro (Exportação):** O gestor extrai um arquivo PDF do Miro, que serve como a "foto" estática do planejamento.
* **SharePoint (Listas):** O gestor acessa as listas do SharePoint que contêm o status atualizado manualmente pela equipe.
* **Power BI (Dashboards):** Os gestores podem usar os relatórios de BI (que leem as listas do SharePoint) para visualizar o "executado".

O procedimento de monitoramento ocorre em rituais de gestão (como balanços semestrais), onde os gestores comparam visualmente o PDF do Miro com os dados do Power BI/SharePoint para identificar desalinhamentos.

**B. Indicar como resolver o RNF (Preventivo e Reativo)**

**Preventivo:** Não existem componentes ou táticas preventivas no sistema atual. A arquitetura de ferramentas desacopladas (Miro e SharePoint) é a própria causa da vulnerabilidade.

**Reativo:** O único mecanismo de "resolução" é reativo e manual. Os componentes envolvidos são:

* **Miro (Plataforma):** Se um desalinhamento é identificado, o gestor pode entrar no Miro e atualizar manualmente o Mapa de Benefícios para refletir a nova realidade do projeto.
* **SharePoint (Listas):** Alternativamente, o gestor pode solicitar à equipe do projeto que ajuste as metas ou o escopo no TAP (dentro da lista do SharePoint) para se adequar à "esperança" original do Miro.

Não há um componente de software que force essa sincronia; a resolução depende inteiramente da intervenção humana.

**C. Indicar como recuperar ou subsidiar o tratamento dos impactos (Recuperação)**

**Quebra de Serviço:** A quebra de serviço, neste caso, é o próprio estado padrão do sistema: a dessincronização. O impacto é a tomada de decisão baseada em dados desalinhados.

**Procedimento de Recuperação:** A "recuperação" é o mesmo procedimento reativo descrito no item B. Como o sistema não detecta a falha, ele não pode iniciar a recuperação.

**Componentes Subsidiários:** Os componentes que subsidiam a recuperação manual são o Miro e o SharePoint. O gestor deve decidir qual das duas "fontes da verdade" está incorreta e atualizá-la manualmente para espelhar a outra.

---

### RNF Crítico 2: Segurança (Integridade de Dados)
**A. Indicar como monitorar o RNF (Monitoramento)**

**Sistemicamente (Reativo):**

* **SharePoint (Histórico de Versão):** O principal componente de monitoramento reativo é o Histórico de Versão da Lista do SharePoint. Se ativado, ele registra o que foi alterado, quando e por quem, após a transação inadequada já ter sido salva.
* **Power BI (Relatórios de Auditoria):** O sistema utiliza um dashboard de BI específico, chamado "Energia Organizacional", para monitorar um aspecto da integridade: o preenchimento dos dados. Ele monitora reativamente "quem está atrasado no preenchimento dos dados", expondo falhas de omissão de dados.

**Manualmente:** O monitoramento é feito por pares e gestores que consomem os dados nos relatórios do Power BI. Se um número ou status parece incorreto, isso dispara uma investigação manual.

**B. Indicar como resolver o RNF (Preventivo e Reativo)**

**Preventivo (Controle de Acesso, não Integridade):**

* O sistema não possui táticas preventivas para a integridade (validação de dados ou workflows de aprovação).
* Ele possui táticas preventivas para Acesso, que limitam quem pode gerar dados incorretos. Os componentes são:
    * **SharePoint (Grupos de Permissão):** O sistema usa grupos de acesso para limitar quais usuários têm permissão de edição em quais itens.
    * **Power Automate (Fluxos):** O sistema utiliza fluxos do Power Automate que leem campos do TAP (como a equipe do projeto) e alocam automaticamente os usuários aos grupos de permissão corretos do SharePoint, gerenciando o acesso.

**Reativo (Auditoria):**

* O único componente reativo é o Histórico de Versão do SharePoint. Ele não resolve o problema, mas fornece a trilha de auditoria necessária para a recuperação manual.

**C. Indicar como recuperar ou subsidiar o tratamento dos impactos (Recuperação)**

**Quebra de Serviço:** A quebra é um dado incorreto sendo salvo no banco de dados (lista do SharePoint) e propagado para os relatórios do Power BI.

**Procedimento de Recuperação:** O procedimento é 100% manual e depende da identificação reativa da falha (seja pelo Histórico de Versão ou por um gestor).

**Componentes Subsidiários:**

* **SharePoint (Histórico de Versão):** Este é o componente-chave. Um usuário autorizado (com permissões gerenciadas pelo Power Automate / SharePoint ) deve acessar o histórico do item, identificar a versão correta e "Restaurar" o item para aquele estado, ou simplesmente editar o item manualmente para corrigir o dado.


## 5.3 Análise de Causas e Impactos
### Análise Integrada das Causas e Impactos das Vulnerabilidades

&emsp;Esta análise consolida as causas-raiz das vulnerabilidades de **Rastreabilidade** e **Segurança (Integridade de Dados)**, detalhando seus impactos combinados no desempenho do sistema e no negócio do PMO do Metrô.

---

#### **Causa-Raiz Integrada**

&emsp;A causa fundamental de ambas as vulnerabilidades é uma **arquitetura de ferramentas desacopladas e baseada em intervenção humana**. O sistema "AS IS" não é um sistema coeso, mas uma coleção de ferramentas de produtividade (Miro, SharePoint, Power BI) que dependem de processos manuais para transferir e validar dados.

* **Para a Rastreabilidade:** A arquitetura falha porque a "ponte" entre o planejamento estratégico (Miro) e a execução (SharePoint) não é um fluxo de dados, mas um **artefato estático (PDF)**. O sistema é, por design, "desacoplado" e não possui táticas preventivas para forçar a sincronia.
* **Para a Segurança (Integridade):** A arquitetura falha porque confunde *Controle de Acesso* (quem pode editar) com *Controle de Integridade* (se a edição está correta). Ela usa o SharePoint como um banco de dados, mas omite uma camada de validação de negócios, como um **fluxo de aprovação formal (workflow)**, permitindo que dados não validados sejam salvos diretamente.

&emsp;Em ambos os casos, o sistema substitui controles sistêmicos robustos por intervenções humanas manuais, reativas e propensas a falhas.

---

#### **Impactos no Desempenho do Sistema**

1.  **Geração de Dados Paralelos e Não Confiáveis:** O impacto sistêmico mais direto é que o sistema opera em um estado constante de dessincronização e corrupção de dados. Ele ativamente produz e armazena dois conjuntos de dados paralelos que não se "conversam" (o PDF do Miro e as listas do SharePoint). Simultaneamente, ele permite que transações "inadequadas" (incorretas ou não autorizadas) sejam salvas como válidas. O sistema, portanto, falha em sua função principal de ser uma fonte única da verdade.

2.  **Funcionalidade Reativa, Não Proativa:** O desempenho do sistema é fundamentalmente reativo. Ele não consegue *prevenir* falhas.
    * Para a **Integridade**, os únicos controles (Histórico de Versão do SharePoint, BI "Energia Organizacional") apenas *apontam* a falha (dado alterado ou dado faltante) *depois* que ela ocorreu.
    * Para a **Rastreabilidade**, o sistema é totalmente cego à falha; a detecção do desalinhamento não é feita por nenhum componente sistêmico, mas por gestores em **rituais manuais** (balanços semestrais).

---

#### **Impactos Críticos no Negócio**

1.  **Erosão da Confiabilidade e Tomada de Decisão Comprometida:** Este é o impacto de negócio mais severo. A gestão do Metrô é forçada a tomar decisões estratégicas com base em relatórios (Power BI) que podem estar, ao mesmo tempo, **incorretos** (devido à falha de integridade) e **desalinhados da estratégia** (devido à falha de rastreabilidade). Isso compromete a confiabilidade de toda a operação do PMO e anula o valor de se ter um sistema de BI, além de impossibilitar a alimentação de uma futura IA.

2.  **Alto Custo de Controle Manual (Ineficiência):** O sistema força o PMO a gastar recursos de alto valor (gestores, analistas) em tarefas de baixo valor (controles manuais e reativos). O custo da arquitetura atual é pago com o tempo da equipe, que precisa:
    * Realizar comparações visuais manuais entre PDFs e dashboards.
    * Monitorar ativamente quem está atrasado no preenchimento de dados (o propósito do BI "Energia Organizacional").
    * Auditar históricos de versão para reverter alterações incorretas.
    
    Isso desvia o foco da equipe da análise estratégica para a "limpeza" de dados, gerando ineficiência e reduzindo o desempenho do próprio PMO.

# 6. Especificação da Solução Técnica do Sistema Novo

_(Descreva como a nova arquitetura elimina as vulnerabilidades e implementa melhorias técnicas e de negócio.)_

---

## 6.1 Revisão do Mapa de RNFs do Sistema Novo
_(Consolide os RNFs aprimorados, detalhando entradas, saídas e controles planejados.)_

---

## 6.2 Táticas Arquiteturais e Componentes Adotados
_(Apresente as táticas e os componentes técnicos que garantem o atendimento dos RNFs.)_

---

## 6.3 Justificativas Arquiteturais e Racional das Decisões
_(Relacione decisões arquiteturais às vulnerabilidades anteriores e às metas de negócio.)_

---

## 6.4 Consolidação Técnica da Solução
_(Sintetize as decisões e seus impactos sobre a qualidade do sistema.)_

---

# 7. Simulação do Sistema Novo
_(Apresente a simulação comparativa entre o sistema atual e o sistema novo, evidenciando as melhorias obtidas nos RNFs selecionados.)_

---

# 8. Implementação dos Mecanismos Arquiteturais
_(Descreva brevemente a implementação prática das táticas e componentes arquiteturais definidos.)_

---

## 8.1 Testes e Validação dos Mecanismos
_(Resuma os testes automatizados criados para validar os mecanismos implementados e indique onde estão localizados no repositório.)_

---

# 9. Revisão do Modelo de Simulação do Sistema Novo
_(Apresente a revisão do modelo de simulação e a comparação entre os resultados do sistema atual e do novo, incluindo condições normais, de exceção e de limite.)_

---

# 10. Ajustes na Implementação
_(Liste os ajustes realizados após os testes, indicando melhorias, critérios de aceitação e evidências no repositório.)_

---

# 11. Evidências de Testes Não Funcionais
_(Apresente os resultados e análises dos testes automatizados não funcionais realizados após os ajustes de implementação.)_

---

# 12. Medição e Avaliação do Sistema Novo
_(Descreva como as medições estruturais e comportamentais comprovam o aprimoramento arquitetural obtido.)_

---

# 13. Tradeoffs Arquiteturais
_(Analise os ganhos e perdas resultantes das decisões arquiteturais e o impacto sobre os requisitos não funcionais e o negócio.)_

---

# 14. [A construir]
_(As próximas seções serão adicionadas conforme os artefatos da Sprint 5 forem definidos.)_


# Referências 


