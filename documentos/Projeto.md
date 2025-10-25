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

- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>
- <a href="https://www.linkedin.com/in/username/">Nome</a>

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
_(Identifique riscos e oportunidades associados ao sistema atual, considerando aspectos técnicos, de negócio e legais.)_

### Matriz de Riscos
_(Insira aqui uma tabela com probabilidade × impacto dos riscos identificados.)_

### Riscos ligados ao sistema
_(Liste vulnerabilidades técnicas, de negócio ou de conformidade legal observadas no sistema.)_

### Oportunidades de melhoria dos SLAs
_(Descreva possibilidades de aprimorar níveis de serviço, incluindo segurança, disponibilidade, desempenho e tolerância a falhas.)_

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
_(Mapeie os requisitos não funcionais priorizados para orientar o desenvolvimento do novo sistema.)_

- **Requisitos vulneráveis no sistema atual:** _(Liste e descreva sucintamente os RNFs com fragilidades observadas.)_  
- **Seleção dos RNFs críticos (2 a 4):** _(Justifique a escolha dos RNFs que terão foco no projeto, relacionando-os às estratégias do negócio e aos riscos identificados.)_

---

## 4.2 Justificativas e Melhorias Esperadas
_(Apresente a argumentação técnica e de negócio para os RNFs selecionados, evidenciando os ganhos projetados para o novo sistema.)_

- **Controle de riscos e mitigação:** _(Explique como o novo sistema corrige os problemas identificados no atual.)_  
- **Melhorias em usabilidade e experiência:** _(Descreva ganhos esperados de eficiência e confiabilidade.)_  
- **Indicadores e evidências de melhoria:** _(Liste métricas que poderão comprovar os resultados esperados.)_

---

## 4.3 Consolidação dos Requisitos e Diretrizes para a Nova Arquitetura
_(Sintetize os requisitos funcionais e não funcionais que nortearão o projeto da nova arquitetura.)_

---

# 5. Avaliação dos Mecanismos Utilizados no Sistema Atual (Diagnóstico ATAM)

Esta seção detalha os **mecanismos e componentes arquiteturais** do sistema atual que justificam as **limitações e vulnerabilidades** observadas nos RNFs.  
O objetivo é compreender **as causas dos defeitos** e construir a base para propor **táticas e soluções evolutivas**.

---

## 5.1 Revisão do Mapa de RNFs e Vulnerabilidades
_(Apresente a consolidação dos RNFs analisados no sistema atual, destacando vulnerabilidades e controles existentes.)_

---

## 5.2 Táticas Arquiteturais e Componentes Adotados
_(Descreva os componentes e táticas arquiteturais implementadas para monitorar, atender e recuperar os RNFs.)_

---

## 5.3 Análise de Causas e Impactos
_(Apresente uma análise integrada das causas das vulnerabilidades encontradas e seus impactos sobre o negócio e o desempenho do sistema.)_

---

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
_conteúdo_

