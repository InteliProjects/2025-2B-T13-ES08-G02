<Table>
  <tr>
    <td width="50%"><a href= "https://www.metro.sp.gov.br/"><img src="img/logo-metrosp.png" alt="Centro Paula Souza" border="0"></td> <br>
    <td width="50%">
      <a href= "https://www.inteli.edu.br/"><img src="img/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a> <br>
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

# Sumário

- [1. Introdução](#1-introdução)
  - [1.1 Termos e Abreviações](#11-termos-e-abreviações)
  - [1.2 Contexto e Motivação](#12-contexto-e-motivação)
  - [1.3 Objetivo](#13-objetivo)
- [2. Descrição do Sistema Atual](#2-descrição-do-sistema-atual)
  - [2.1 Visão Geral e Contexto de Negócio](#21-visão-geral-e-contexto-de-negócio)
  - [2.2 Riscos e Oportunidades](#22-riscos-e-oportunidades)
- [3. Visão de Modelo Comportamental (Simulação do Sistema Atual)](#3-visão-de-modelo-comportamental-simulação-do-sistema-atual)
  - [3.1 Estrutura Estática do Modelo](#31-estrutura-estática-do-modelo)
    - [3.1.1 RNFs Selecionados para Simulação](#311-rnfs-selecionados-para-simulação)
    - [3.1.2 Elementos do Sistema Envolvidos nos RNFs](#312-elementos-do-sistema-envolvidos-nos-rnfs)
    - [3.1.3 Estrutura e Conexões entre os Elementos](#313-estrutura-e-conexões-entre-os-elementos)
    - [3.1.4 Parâmetros da Simulação](#314-parâmetros-da-simulação)
  - [3.2 Modelagem Comportamental e Simulação dos RNFs](#32-modelagem-comportamental-e-simulação-dos-rnfs)
    - [3.2.1 Cenários de Simulação Definidos](#321-cenários-de-simulação-definidos)
    - [3.2.2 Níveis de Simulação e Foco das Melhorias](#322-níveis-de-simulação-e-foco-das-melhorias)
    - [3.2.3 Dados e Evidências da Simulação](#323-dados-e-evidências-da-simulação)
  - [3.3 Consolidação dos Resultados da Simulação](#33-consolidação-dos-resultados-da-simulação)
    - [3.3.1 Análise Integrada dos Resultados](#331-análise-integrada-dos-resultados)
      - [3.3.1.1 Principais Achados Esperados](#3311-principais-achados-esperados)
      - [3.3.1.2 Comparação AS-IS vs TO-BE](#3312-comparação-as-is-vs-to-be)
      - [3.3.1.3 Implicações para a Arquitetura do Sistema](#3313-implicações-para-a-arquitetura-do-sistema)
    - [3.3.2 Evidências e Métricas de Validação](#332-evidências-e-métricas-de-validação)
    - [3.3.3 Recomendações Arquiteturais](#333-recomendações-arquiteturais)
- [4. Arquitetura do Sistema Novo – Especificação de Requisitos](#4-arquitetura-do-sistema-novo--especificação-de-requisitos)
  - [4.1 Requisitos Não Funcionais do Sistema Novo](#41-requisitos-não-funcionais-do-sistema-novo)
  - [4.2 Justificativas e Melhorias Esperadas](#42-justificativas-e-melhorias-esperadas)
  - [4.3 Consolidação dos Requisitos e Diretrizes para a Nova Arquitetatura](#43-consolidação-dos-requisitos-e-diretrizes-para-a-nova-arquitetatura)
- [5. Avaliação dos Mecanismos Utilizados no Sistema Atual (Diagnóstico ATAM)](#5-avaliação-dos-mecanismos-utilizados-no-sistema-atual-diagnóstico-atam)
  - [5.1 Revisão do Mapa de RNFs e Vulnerabilidades](#51-revisão-do-mapa-de-rnfs-e-vulnerabilidades)
  - [5.2 Táticas Arquiteturais e Componentes Adotados](#52-táticas-arquiteturais-e-componentes-adotados)
  - [5.3 Análise de Causas e Impactos](#53-análise-de-causas-e-impactos)
- [6. Especificação da Solução Técnica do Sistema Novo](#6-especificação-da-solução-técnica-do-sistema-novo)
  - [6.1 Revisão do Mapa de RNFs do Sistema Novo](#61-revisão-do-mapa-de-rnfs-do-sistema-novo)
  - [6.2 Táticas Arquiteturais e Componentes Adotados](#62-táticas-arquiteturais-e-componentes-adotados)
  - [6.3 Justificativas Arquiteturais e Racional das Decisões](#63-justificativas-arquiteturais-e-racional-das-decisões)
  - [6.4 Consolidação Técnica da Solução](#64-consolidação-técnica-da-solução)
  - [6.5 Visão Arquitetural (Modelo C4)](#65-visão-arquitetural-modelo-c4)
- [8. Implementação dos Mecanismos Arquiteturais](#8-implementação-dos-mecanismos-arquiteturais)
  - [8.1 Testes e Validação dos Mecanismos](#81-testes-e-validação-dos-mecanismos)
- [9. Revisão do Modelo de Simulação do Sistema Novo](#9-revisão-do-modelo-de-simulação-do-sistema-novo)
  - [9.1. RNF Segurança: Detecção de Anomalias por IA](#91-rnf-segurança-detecção-de-anomalias-por-ia)
  - [9.2. RNF Rastreabilidade: Integridade Documental](#92-rnf-rastreabilidade-integridade-documental)
  - [9.3. Síntese das Simulações](#93-síntese-das-simulações)
- [10. Ajustes na Implementação](#10-ajustes-na-implementação)
  - [10.1. Identificação de Ajustes a Serem Implementados](#101-identificação-de-ajustes-a-serem-implementados)
    - [10.1.1. Mapa de Ajustes Baseados nos Testes Não Funcionais](#1011-mapa-de-ajustes-baseados-nos-testes-não-funcionais)
    - [10.1.2. Critérios de Aceitação por Ajuste](#1012-critérios-de-aceitação-por-ajuste)
  - [10.2. Códigos dos Ajustes](#102-códigos-dos-ajustes)
    - [10.2.1. Organização e Atualização da Documentação de Código](#1021-organização-e-atualização-da-documentação-de-código)
    - [10.2.2. Código no GitHub](#1022-código-no-github)
  - [10.3. Melhorias Implementadas e Próximos Passos](#103-melhorias-implementadas-e-próximos-passos)
    - [10.3.1. Melhorias Consolidadas](#1031-melhorias-consolidadas)
    - [10.3.2. O Que Faltou e Pode Ser Melhorado (Backlog)](#1032-o-que-faltou-e-pode-ser-melhorado-backlog)
    - [10.3.3. Recomendações para Deploy em Produção](#1033-recomendações-para-deploy-em-produção)
  - [10.4. Síntese dos Ajustes](#104-síntese-dos-ajustes)
- [11. Mapa e Resultados de Testes Automatizados](#11-mapa-e-resultados-de-testes-automatizados)
  - [11.1 Mapa de Testes Automatizados](#111-mapa-de-testes-automatizados)
    - [11.1.1 RNF 1: Rastreabilidade (Ingestão e Persistência)](#1111-rnf-1-rastreabilidade-ingestão-e-persistência)
    - [11.1.2 RNF 2: Seguranca (Deteccao de Anomalias)](#1112-rnf-2-seguranca-deteccao-de-anomalias)
  - [11.2 Registros de Testes Automatizados](#112-registros-de-testes-automatizados)
    - [11.2.1 Resultados: Front-End / Gerador de Logs](#1121-resultados-front-end--gerador-de-logs)
    - [11.2.2 Resultados: Componente ReceiveData (Ingestão)](#1122-resultados-componente-receivedata-ingestão)
    - [11.2.3 Resultados: Componente ProcessData (Análise e IA)](#1123-resultados-componente-processdata-análise-e-ia)
    - [11.2.4 Resultados: Teste Automatizado de Rastreabilidade (RNF 1)](#1124-resultados-teste-automatizado-de-rastreabilidade-rnf-1)
    - [11.2.5 Resultados: Lambda de Alerta de Anomalias / Envio de E-mail (`send_email`)](#1125-resultados-lambda-de-alerta-de-anomalias--envio-de-e-mail-send_email)
  - [11.3 Avaliação dos Resultados e Limites do Sistema](#113-avaliação-dos-resultados-e-limites-do-sistema)
  - [11.4 Avaliação dos Riscos Resultantes](#114-avaliação-dos-riscos-resultantes)
- [12. Medição e Avaliação do Sistema Novo](#12-medição-e-avaliação-do-sistema-novo)
  - [12.1 Medições Comportamentais (Dinâmicas)](#121-medições-comportamentais-dinâmicas)
  - [12.2 Medições Estruturais (Estáticas)](#122-medições-estruturais-estáticas)
  - [12.3 Análise Integrada e Storytelling de Dados](#123-análise-integrada-e-storytelling-de-dados)
  - [12.4 Justificativa da Estratégia de Testes e Relação com RNFs](#124-justificativa-da-estratégia-de-testes-e-relação-com-rnfs)
  - [12.5 Trade-offs e Teorema CAP](#125-trade-offs-e-teorema-cap)
- [13. Tradeoffs Arquiteturais](#13-tradeoffs-arquiteturais)
  - [13.1 Mapeamento de Tradeoffs de Arquitetura de Acordo com Requisitos Conflitantes](#131-mapeamento-de-tradeoffs-de-arquitetura-de-acordo-com-requisitos-conflitantes)
  - [13.2 Evidência dos Tradeoffs com Base em Medidas Realizadas](#132-evidência-dos-tradeoffs-com-base-em-medidas-realizadas)
- [14. Evolução Arquitetural](#14-evolução-arquitetural)
  - [14.1. Timeline da Evolução: A Jornada de Maturação do Sistema](#141-timeline-da-evolução-a-jornada-de-maturação-do-sistema)
  - [14.2. Business Drivers e Desafios de Evolução: Diagnóstico do Sistema Atual (AS-IS)](#142-business-drivers-e-desafios-de-evolução-diagnóstico-do-sistema-atual-as-is)
  - [14.3 Riscos e Oportunidades como Requisitos Não Funcionais](#143-riscos-e-oportunidades-como-requisitos-não-funcionais)
  - [14.4. Seleção e Foco dos RNFs](#144-seleção-e-foco-dos-rnfs)
  - [14.5. Componentes e Tecnologias Utilizadas](#145-componentes-e-tecnologias-utilizadas)
  - [14.6. Simulação do sistema atual](#146-simulação-do-sistema-atual)
  - [14.7. Decisões arquiteturais e simulações](#147-decisões-arquiteturais-e-simulações)
- [Referências](#referências)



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
  <sub>Figura 2.1.1 - Fluxo Atual do Sistema </sub> <br>
  <img src="img/FluxoAtual.png" width="100%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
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

<div align="center">
  <sub>Figura 2.2.1 - Matriz de Risco</sub> <br> 
  <img src="img/risk_matrix_reduced.png" width="80%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>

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

| RNF                 | Descrição                                                                                                  | Motivo de Escolha                                                                                                                                                         |
| :------------------ | :--------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Segurança**       | Controle de acesso, integridade e proteção contra manipulação indevida de dados em ambientes colaborativos | O SharePoint atual permite que usuários internos e externos compartilhem ou alterem arquivos sem auditoria centralizada, expondo dados sensíveis do portfólio estratégico |
| **Rastreabilidade** | Capacidade de identificar e auditar modificações, versões e histórico de alterações nos documentos         | O alto volume de documentos (15k+) e a ausência de logs unificados tornam difícil rastrear alterações, comprometendo a confiabilidade dos dados                           |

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

| Parâmetro                   | Descrição                                                        | Tipo    | Unidade  |
| :-------------------------- | :--------------------------------------------------------------- | :------ | :------- |
| Nº de usuários simultâneos  | Quantidade de pessoas acessando SharePoint e Miro ao mesmo tempo | Inteiro | usuários |
| Taxa de acessos indevidos   | % de acessos que não possuem permissão adequada                  | Float   | %        |
| Taxa de logs ausentes       | % de operações sem registro no histórico                         | Float   | %        |
| Tempo médio de auditoria    | Tempo necessário para identificar uma alteração                  | Float   | segundos |
| Taxa de propagação de erros | % de documentos exportados com inconsistências                   | Float   | %        |
| Taxa de upload malicioso    | % de arquivos nocivos enviados com sucesso                       | Float   | %        |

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

| RNF                 | Nível         | Descrição                                                                        | Resultado Esperado                                               |
| :------------------ | :------------ | :------------------------------------------------------------------------------- | :--------------------------------------------------------------- |
| **Segurança**       | N1 (atual)    | SharePoint com permissões padrão e links públicos                                | Alta vulnerabilidade e falta de rastreamento                     |
| **Segurança**       | N2 (proposto) | GitHub com controle de branches, histórico e autenticação Git                    | Detecção automática de alterações e maior controle de permissões |
| **Rastreabilidade** | N1 (atual)    | Histórico de versões parcial e descentralizado                                   | Dificuldade de auditar e validar dados                           |
| **Rastreabilidade** | N2 (proposto) | Histórico consolidado no GitHub com commits versionados e Copilot para consultas | Rastreabilidade total e auditoria automatizada                   |

### 3.2.3 Dados e Evidências da Simulação

_Esta seção será preenchida após a execução dos testes de simulação na próxima fase do projeto._

**Indicadores a serem medidos:**

| RNF                 | Indicador                                 | Interpretação                                 |
| :------------------ | :---------------------------------------- | :-------------------------------------------- |
| **Segurança**       | Taxa de acessos indevidos detectados      | Mostra a vulnerabilidade da arquitetura atual |
| **Segurança**       | Tempo médio de resposta a incidentes      | Mede agilidade de detecção e bloqueio         |
| **Rastreabilidade** | Taxa de logs ausentes                     | Evidencia falhas no controle de histórico     |
| **Rastreabilidade** | Tempo médio de auditoria                  | Mede esforço humano para rastrear alterações  |
| **Rastreabilidade** | Nº médio de versões válidas por documento | Mostra consistência do versionamento          |

**Metodologia de coleta:**

- Simulação de cenários críticos usando ferramentas de teste automatizado
- Medição de métricas de performance e segurança
- Análise comparativa entre sistema atual (AS-IS) e sistema proposto (TO-BE)

---

## 3.3 Consolidação dos Resultados da Simulação

### 3.3.1 Análise Integrada dos Resultados

_Esta seção será preenchida após a execução e análise dos testes de simulação._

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

_As recomendações serão baseadas nos resultados da simulação e orientarão a especificação da nova arquitetura._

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

1. **Rastreabilidade** As alterações nos Mapas de Benefício (Miro) são estáticas ("fotos"). As alterações nos dados do SharePoint (Simulador) são voláteis; o histórico de versão nativo não é um log de auditoria detalhado, centralizado e imutável. É impossível responder "Quem alterou o quê e quando?" de forma confiável através dos sistemas.

2. **Segurança (Integridade e Análise)**: O sistema atual não possui mecanismos para analisar os dados de entrada em busca de anomalias ou "movimentações suspeitas". Se um dado incorreto (acidental ou intencional) é inserido, ele é aceito como verdadeiro, poluindo os relatórios e levando a tomadas de decisão baseadas em informações comprometidas.

3. **Interoperabilidade**: O sistema não possui capacidade de ler ou interpretar arquivos não padronizados. Como a gestão de cronogramas é livre (Excel, Project, etc.), o sistema não consegue extrair dados de avanço (previsto vs. realizado) das fontes originais, dependendo que os líderes de projeto insiram manualmente esses números em listas do SharePoint.

4. **Integridade e Consistência dos Dados**: Como consequência da falta de interoperabilidade, os dados de status de projeto são inseridos manualmente. Isso cria um risco de inconsistência, onde o relatório de status (no SharePoint) pode não refletir a realidade do arquivo de cronograma, levando a decisões baseadas em dados defasados ou incorretos.

5. **Usabilidade e Eficiência**: A arquitetura atual impõe uma alta carga de trabalho manual e repetitivo aos usuários (PMO e Líderes de Projeto), como a redigitação de dados do Mapa de Benefícios para o Termo de Abertura do Projeto (TAP) e o preenchimento manual de relatórios de status mensais.

6. **Disponibilidade da Informação**: A informação estratégica (ex: "Qual a probabilidade deste benefício ser atingido?") não está disponível em tempo real, dependendo de análises e consolidações manuais trabalhosas.

### Seleção dos RNFs críticos (2 a 4):

Com base nas vulnerabilidades listadas e no objetivo de negócio (evoluir para uma gestão de portfólio assistida por IA), dois RNFs foram selecionados como o foco crítico do projeto:

- **RNF 1: Rastreabilidade (O "Log")**: É o pilar da fundação. O business driver é garantir que toda alteração relevante no Miro e no Simulador de SharePoint seja capturada e armazenada como um log imutável e detalhado no GitHub. O foco é a coleta de dados robusta, pois sem isso, a IA não pode operar.

- **RNF 2: Segurança (Detecção de Anomalias / Integridade)**: É o pilar da inteligência. O driver é a capacidade do sistema de usar a IA para analisar ativamente esses logs do GitHub. O foco é a análise de segurança para garantir a integridade dos dados, buscando padrões que indiquem riscos ou "movimentações suspeitas".

---

## 4.2 Justificativas e Melhorias Esperadas

A nova arquitetura (TO-BE) é projetada para endereçar diretamente as vulnerabilidades dos três RNFs críticos selecionados.

Controle de riscos e mitigação:

**RNF 1: Rastreabilidade (O "Log")**: A nova arquitetura implementará um mecanismo de preparação de dados. Este componente irá monitorar o Miro e o Simulador de SharePoint e traduzir toda alteração de negócio em um commit de log detalhado no GitHub.

- Risco Mitigado: Elimina o risco de logs descentralizados, estáticos ou inexistentes. O GitHub torna-se o hub de auditoria e a fonte única da verdade para todo o histórico do projeto, implementando a tática de Auditoria Imutável.

- Melhorias em usabilidade e experiência: O PMO não precisa mais "caçar" o histórico em múltiplas ferramentas. A IA pode agora consultar um único local para obter o histórico completo.

**RNF 2: Segurança (Detecção de Anomalias / Integridade)**:A nova arquitetura implementa um motor de análise (IA). Este componente lê proativamente os logs do GitHub para executar análises de segurança e progresso.

- Risco Mitigado: Implementa a tática de Detecção de Anomalias (Intrusion Detection). A IA analisa os logs em busca de padrões anômalos que o sistema atual ignora (ex: alterações de status fora do horário comercial, regressão de progresso, múltiplas alterações de orçamento). Isso mitiga o risco de dados corrompidos serem usados para tomada de decisão.

- Melhorias em usabilidade e experiência: O PMO ganha uma "visão mais holística". O sistema muda de reativo (PMO encontra o erro) para proativo (IA alerta o PMO sobre "movimentações suspeitas" via Dashboard ou relatórios semanais).

### Indicadores e evidências de melhoria:

| RNF Crítico         | Indicador de Melhoria                                                | Sistema Atual (AS-IS)                                                      | Sistema Novo (TO-BE)                                               |
| :------------------ | :------------------------------------------------------------------- | :------------------------------------------------------------------------- | :----------------------------------------------------------------- |
| **Rastreabilidade** | Tempo para auditar uma alteração específica (Quem/O quê/Quando).     | Horas / Dias. (Análise manual de logs descentralizados, se existirem).     | Segundos. (Consulta direta da IA no log centralizado do GitHub).   |
| **Segurança**       | Tempo para detectar uma "movimentação suspeita" (ex: input anômalo). | BInfinito / Manual. (O sistema não detecta, depende da descoberta humana). | Tempo Real / Horário. (Monitoramento contínuo ou em lote pela IA). |

---

## 4.3 Consolidação dos Requisitos e Diretrizes para a Nova Arquitetatura

A análise das seções 4.1 e 4.2 consolida que a nova arquitetura será norteada por duas diretrizes principais, que corrigem as vulnerabilidades centrais do sistema atual sem alterar o fluxo de trabalho do usuário.

1.  **Diretriz 1: Auditoria Centralizada via Logs (Rastreabilidade)**
    A arquitetura deve garantir que toda interação de negócio (seja do Miro ou do Simulador de SharePoint) seja capturada, processada por um mecanismo de software e armazenada como um commit de log estruturado e imutável no GitHub. O GitHub atuará como o hub de auditoria do sistema.

2.  **Diretriz 2: Análise Proativa por IA (Segurança e Progresso)**
    A arquitetura deve implementar um motor de análise (IA) que consome ativamente os logs do GitHub. A IA é responsável por duas análises: (A) verificação do progresso (comparando o executado com o Mapa de Benefícios) e (B) verificação de integridade (buscando "movimentações suspeitas").

Estas diretrizes mudam o sistema de um repositório passivo para uma plataforma de análise ativa.

---

# 5. Avaliação dos Mecanismos Utilizados no Sistema Atual (Diagnóstico ATAM)

Esta seção detalha os **mecanismos e componentes arquiteturais** do sistema atual que justificam as **limitações e vulnerabilidades** observadas nos RNFs.
O objetivo é compreender **as causas dos defeitos** e construir a base para propor **táticas e soluções evolutivas**.

## 5.1 Revisão do Mapa de RNFs e Vulnerabilidades

&emsp;A análise do sistema "AS IS" revela uma arquitetura descentralizada (Miro, SharePoint, Power BI) conectada por processos manuais, resultando em vulnerabilidades críticas de requisitos não funcionais. Não existem controles sistêmicos preventivos robustos; o monitoramento e a recuperação são, em sua maioria, reativos e dependem de intervenção humana.

- **Rastreabilidade:** Vulnerável. O planejamento estratégico (Mapa de Benefícios no Miro) é um artefato estático (PDF) e não é transferido para a base operacional (SharePoint). O controle existente é 100% manual, exigindo que gestores comparem visualmente o PDF com os relatórios do Power BI.
- **Segurança (Gestão de Acesso):** Vulnerável. O processo de permissão é fragmentado e manual. O controle existente é a criação manual de grupos no SharePoint e o cadastro manual de usuários para RLS no Power BI, representando um gargalo operacional e um risco de compliance.
- **Integridade e Consistência dos Dados:** Vulnerável. A falta de interoperabilidade exige a inserção manual de dados de status (previsto vs. realizado) em listas do SharePoint. O controle de integridade é inexistente; o único controle reativo é o Histórico de Versão do SharePoint, que permite a recuperação manual após a falha.
- **Interoperabilidade:** Vulnerável. O sistema não lê arquivos não padronizados (Excel, Project), dependendo de entrada manual para alimentar as listas do SharePoint.
- **Usabilidade e Eficiência:** Vulnerável. A arquitetura impõe alta carga de trabalho manual e repetitivo (redigitação de dados do Miro para o TAP, preenchimento de relatórios de status).
- **Disponibilidade da Informação:** Vulnerável. Informações estratégicas (ex: probabilidade de atingir benefícios) não estão disponíveis em tempo real, dependendo de consolidações manuais.

## 5.2 Táticas Arquiteturais e Componentes Adotados

### RNF Crítico 1: Rastreabilidade (O "Log")

**Vulnerabilidade:** Logs de alteração descentralizados, inexistentes ou estáticos (ex: "fotos" do Miro), tornando a auditoria completa impossível.

**A. Entrada:**

- Transações de planejamento (alterações no Mapa de Benefício no Miro).
- Transações de execução (atualizações de status de projeto no SharePoint/Simulador).

**B. Saída:**

- **Transações Corretas:** N/A (o sistema não possui um mecanismo para criar um log de auditoria unificado).
- **Transações Inadequadas:** A saída é a própria vulnerabilidade: dados estáticos (PDFs) e dados voláteis (listas do SharePoint sem histórico de auditoria robusto), ambos desconectados.

**C. Controle do RNF:**

- **Manual e Reativo.** Não existe controle sistêmico. O controle é 100% humano, onde os gestores devem "caçar" as informações em diferentes ferramentas (Miro, E-mails, SharePoint) para tentar entender o histórico de uma mudança.

---

### RNF Crítico 2: Segurança (Detecção de Anomalias / Integridade)

**Vulnerabilidade:** Ausência total de análise proativa sobre os dados inseridos. O sistema confia cegamente que todo _input_ é válido e não busca "movimentações suspeitas".

**A. Entrada:**

- Total de transações de edição de dados no SharePoint/Simulador (ex: 15 alterações de orçamento em uma hora; input de status às 3h da manhã; regressão de progresso de 90% para 50%).

**B. Saída:**

- **Transações Corretas (Validadas):** O sistema não as diferencia.
- **Transações Inadequadas (Suspeitas):** A transação é salva e efetivada diretamente. Não há alerta. O dado suspeito é tratado como "correto" e alimenta os dashboards.

**C. Controle do RNF:**

- **Inexistente.** O sistema atual não possui _nenhuma_ tática ou componente para a detecção de anomalias. Ele controla apenas o _Acesso_ (quem pode editar), mas não a _Integridade_ (se a edição é suspeita ou anômala). O PMO só descobre o problema se, manualmente, notar algo estranho nos relatórios.

## 5.3 Análise de Causas e Impactos

### Análise Integrada das Causas e Impactos das Vulnerabilidades

&emsp;Esta análise consolida as causas-raiz das vulnerabilidades de **Rastreabilidade** e **Segurança (Detecção de Anomalias)**, detalhando seus impactos combinados no desempenho do sistema e no negócio do PMO do Metrô.

#### **Causa-Raiz Integrada**

&emsp;A causa fundamental de ambas as vulnerabilidades é uma **arquitetura de ferramentas desacopladas e baseada em intervenção humana**. O sistema "AS IS" não é um sistema coeso, mas uma coleção de ferramentas de produtividade (Miro, SharePoint, Power BI) que dependem de processos manuais para transferir e validar dados.

- **Para a Rastreabilidade:** A arquitetura falha porque a "ponte" entre o planejamento estratégico (Miro) e a execução (SharePoint) não é um fluxo de dados, mas um **artefato estático (PDF)**. O sistema é, por design, "desacoplado" e não possui táticas preventivas para forçar a sincronia. Além disso, os logs de alteração são descentralizados, inexistentes ou estáticos, tornando impossível rastrear o histórico completo de mudanças.
- **Para a Segurança (Detecção de Anomalias):** O sistema atual não possui **capacidade de análise de padrões comportamentais**. Ele não consegue processar os logs de alterações para identificar padrões anômalos automaticamente (ex: múltiplas alterações de orçamento em curto período, regressões de progresso, alterações fora do horário comercial, frequências suspeitas de modificações). A detecção de "movimentações suspeitas" depende exclusivamente de análise manual e exaustiva por parte dos gestores, que precisam revisar manualmente os históricos e relatórios para identificar comportamentos anômalos. O sistema aceita todas as transações como válidas, sem nenhum mecanismo de análise proativa que possa alertar sobre padrões incomuns.
  &emsp;Em ambos os casos, o sistema substitui controles sistêmicos robustos e análises automatizadas por intervenções humanas manuais, reativas e propensas a falhas.

---

#### **Impactos no Desempenho do Sistema**

1.  **Ausência de Análise Automatizada de Padrões:** O sistema não possui capacidade de processar os logs de alterações para identificar padrões comportamentais. Ele não consegue detectar automaticamente quando múltiplas alterações de orçamento ocorrem em um curto período, quando há regressões suspeitas de progresso (ex: de 90% para 50%), quando alterações ocorrem em horários incomuns (ex: às 3h da manhã), ou quando há frequências anômalas de modificações. Todas essas análises dependem de intervenção humana manual, tornando o sistema fundamentalmente cego a padrões suspeitos que poderiam indicar problemas operacionais ou de segurança.
2.  **Funcionalidade Reativa, Não Proativa:** O desempenho do sistema é fundamentalmente reativo. Ele não consegue _prevenir_ ou _alertar proativamente_ sobre problemas.
    - Para a **Rastreabilidade**, o sistema é totalmente cego à falha; a detecção do desalinhamento não é feita por nenhum componente sistêmico, mas por gestores em **rituais manuais** (balanços semestrais). A geração de dados paralelos e desconectados (PDFs do Miro e listas do SharePoint) não é detectada automaticamente.
    - Para a **Detecção de Anomalias**, o sistema não possui mecanismo algum para analisar os dados inseridos e identificar comportamentos suspeitos. Ele simplesmente aceita todas as transações como válidas e as registra. Os únicos controles existentes (Histórico de Versão do SharePoint, BI "Energia Organizacional") apenas _apontam_ a falha (dado alterado ou dado faltante) _depois_ que ela ocorreu, mas não analisam padrões ou comportamentos anômalos.

---

#### **Impactos Críticos no Negócio**

1.  **Cegueira Operacional e Detecção Tardia de Problemas:** Este é o impacto de negócio mais severo relacionado à detecção de anomalias. O PMO não possui capacidade de detectar proativamente padrões suspeitos que podem indicar problemas operacionais, erros sistemáticos ou até mesmo comportamentos maliciosos. Movimentações anômalas (como regressões de progresso, alterações frequentes de orçamento, ou mudanças em horários incomuns) só são descobertas quando gestores manualmente revisam relatórios e identificam "algo estranho". Isso significa que problemas podem persistir por semanas ou meses antes de serem detectados, comprometendo a confiabilidade dos dados e a qualidade das decisões estratégicas. Além disso, a ausência de rastreabilidade completa (logs descentralizados e estáticos) impede que mesmo uma análise manual possa ser realizada de forma confiável, pois não há registro histórico completo e centralizado das alterações.
2.  **Alto Custo de Análise Manual e Perda de Oportunidades de Análise Estratégica:** O sistema força o PMO a gastar recursos de alto valor (gestores, analistas) em tarefas de baixo valor (análise manual de padrões e detecção reativa de anomalias). O custo da arquitetura atual é pago com o tempo da equipe, que precisa:
    - Realizar análises manuais e exaustivas dos logs e relatórios para identificar padrões suspeitos.
    - Realizar comparações visuais manuais entre PDFs e dashboards para detectar desalinhamentos.
    - Monitorar ativamente quem está atrasado no preenchimento de dados (o propósito do BI "Energia Organizacional").
    - Auditar históricos de versão manualmente para identificar alterações que possam indicar problemas.
      Isso desvia o foco da equipe da análise estratégica e preditiva para a "detecção manual de problemas", gerando ineficiência e reduzindo o desempenho do próprio PMO. A equipe não consegue focar em análises avançadas (como simulação de portfólios ou cálculo de probabilidades de benefícios) porque está ocupada com tarefas básicas de detecção que deveriam ser automatizadas.

---

# 6. Especificação da Solução Técnica do Sistema Novo

## 6.1 Revisão do Mapa de RNFs do Sistema Novo

A nova arquitetura é fundamentada em um modelo **Serverless** e **Assíncrono (Batch/Event-Driven)**, focado em garantir a ingestão rápida de dados e uma análise profunda de integridade via Inteligência Artificial.

#### **RNF 1: Rastreabilidade (Ingestão e Persistência de Logs)**

- **Descrição:** Garantir que todas as alterações e eventos gerados pelas fontes de dados (Front-end/Simulador) sejam capturados imediatamente, estruturados e persistidos em um banco de dados NoSQL flexível, mantendo o registro original intacto ("Raw Data") para auditoria futura.
- **Entrada:**
  - `Chamadas JSON (HTTPS)` enviadas pelo Front-end/Simulador contendo metadados do usuário, ação e payload.
- **Controle (Componentes):**
  - `API Gateway (HTTP API)`: Ponto de entrada público e seguro que recebe as requisições REST.
  - `Lambda receive_data`: Função leve responsável por receber o payload, higienizar dados básicos, gerar timestamps e salvar imediatamente no banco.
- **Saída:**
  - `Log estruturado` persistido no `DynamoDB` com status inicial de processamento (ex: "Não processado").

#### **RNF 2: Segurança (Detecção de Anomalias / Integridade)**

- **Descrição:** Utilizar um motor de IA Generativa (Google Gemini) para analisar lotes de logs pendentes, aplicando regras de negócio complexas (horário, semântica, variação numérica) para identificar fraudes, erros ou ataques que passariam despercebidos por validações estáticas.
- **Entrada:**
  - `Gatilho Temporal (EventBridge)` ou invocação manual, que inicia o ciclo de auditoria.
  - `Logs pendentes` recuperados do `DynamoDB`.
- **Controle (Componentes):**
  - `EventBridge (Scheduler)`: Agendador que dispara a rotina de análise periodicamente (ex: 1x ao dia) ou sob demanda.
  - `Lambda process_data`: O "cérebro" do sistema. Utiliza **Layers customizadas** (Python libs) para integrar com o Google Gemini, envia os dados para análise e interpreta o veredito.
  - `Lambda send_email`: Microsserviço de notificação acionado apenas quando uma anomalia é confirmada.
- **Saída:**
  - `Atualização do Log` no `DynamoDB` com o veredito da IA (`is_anomaly: true/false` e a explicação).
  - `Alerta Ativo` (E-mail) enviado aos gestores caso uma anomalia crítica seja detectada.

---

## 6.2 Táticas Arquiteturais e Componentes Adotados

Para satisfazer os RNFs de Rastreabilidade e Segurança na nova arquitetura Serverless, adotamos as seguintes táticas:

| Tática Arquitetural                  | Componente(s) Implementador(es)                  | RNF Atendido |
| :----------------------------------- | :----------------------------------------------- | :----------- |
| **Ingestão Desacoplada**             | `API Gateway` + `Lambda receive_data`            | RNF 1        |
| **Persistência Schemaless**          | `Amazon DynamoDB`                                | RNF 1        |
| **Processamento em Lote (Batch)**    | `EventBridge` + `Lambda process_data`            | RNF 2        |
| **Gestão de Dependências Complexas** | `AWS Lambda Layers` (via S3)                     | RNF 2        |
| **Análise Cognitiva (LLM)**          | `Google Gemini 1.5 Flash` (via SDK Google GenAI) | RNF 2        |
| **Comunicação Inter-serviços**       | `AWS SDK (Boto3)` (Lambda invoca Lambda)         | RNF 2        |

---

## 6.3 Justificativas Arquiteturais e Racional das Decisões

As decisões de design para a nova arquitetura "TO-BE" priorizam baixo custo operacional (pay-per-use), facilidade de manutenção (Infraestrutura como Código com Terraform) e inteligência avançada.

- **Racional da Rastreabilidade (RNF 1):**

  - **Por que DynamoDB?** O DynamoDB foi escolhido por sua capacidade de armazenar JSONs arbitrários (`log_data`) sem necessidade de migração de schema rígido. Isso permite que o sistema audite diferentes tipos de eventos (Miro, Project, Excel) sem alterações no banco de dados.
  - **Por que Lambda `receive_data` separada?** Para garantir baixa latência ao usuário. A função de recebimento apenas salva o dado e retorna "OK". Ela não espera a IA processar (que pode levar segundos), garantindo uma experiência fluida no Front-end.

- **Racional da Segurança/Integridade (RNF 2):**
  - **Por que Google Gemini (IA)?** Regras estáticas (ex: `if value > 1000`) falham em detectar nuances como "Texto sem sentido" ou "Contexto de segurança". O Gemini consegue interpretar semântica e aplicar regras subjetivas de negócio (ex: "Mudança brusca sem justificativa").
  - **Por que Lambda Layers via S3?** A biblioteca do Google GenAI e suas dependências (Pydantic, etc.) excedem o limite de upload direto da AWS Lambda. A arquitetura utiliza um Bucket S3 para armazenar a Layer zipada, permitindo que a função `process_data` carregue ambientes Python complexos sem falhas de deploy.
  - **Por que EventBridge?** A auditoria não precisa ser síncrona. O processamento agendado (Batch) permite analisar o "dia fechado" ou períodos específicos, otimizando custos e permitindo uma visão consolidada das anomalias.

---

## 6.4 Consolidação Técnica da Solução

O fluxo operacional da nova arquitetura implementa os RNFs da seguinte maneira:

1.  **Registro (RNF 1):** O sistema de origem envia um POST para a URL do `API Gateway`.
2.  **Persistência Rápida (RNF 1):** A `receive_data` recebe o JSON, adiciona um ID único e Timestamp, e salva no `DynamoDB` com a flag `has_anomalies.explanation = "Não processado"`.
3.  **Acionamento (RNF 2):** O `EventBridge` (ou gatilho manual) acorda a função `process_data`.
4.  **Varredura e Análise (RNF 2):**
    - A `process_data` escaneia o DynamoDB buscando apenas itens pendentes.
    - Para cada item, ela monta um **Prompt de Engenharia** contendo as regras de negócio (Horário, Valores, Texto).
    - O log é enviado ao **Google Gemini**.
5.  **Veredito e Ação (RNF 2):**
    - O Gemini retorna um JSON estruturado (`is_anomaly`, `reason`).
    - A Lambda atualiza o item no DynamoDB com a explicação da IA.
    - Se for uma anomalia, a função `process_data` invoca assincronamente a `send_email` para alertar o PMO imediatamente.

## 6.5. Visão Arquitetural (Modelo C4)

Para detalhar a estrutura lógica e física da solução proposta, utilizamos o modelo C4 para representar o Contexto e os Containers do sistema MetroHub.

### Nível 1: Diagrama de Contexto
Este diagrama situa o sistema MetroHub no ecossistema do Metrô-SP, evidenciando as integrações com sistemas legados (SharePoint, Miro) e os usuários (Gestores PMO).

<div align="center">
  <sub>Figura 6.5.1 - C4 Nível 1: Diagrama de Contexto</sub> <br>
  <img src="img/c4_level_context.png" width="80%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>

### Nível 2: Diagrama de Containers
Este diagrama explode o sistema MetroHub para detalhar seus principais containers implantáveis (API Gateway, Lambdas, DynamoDB) e as tecnologias escolhidas.

<div align="center">
  <sub>Figura 6.5.2 - C4 Nível 2: Diagrama de Containers</sub> <br>
  <img src="img/c4_level2_containers.png" width="80%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>

---

# 8. Implementação dos Mecanismos Arquiteturais

<br/>
<div align="center">
  <sub>Figura 6.5.3 - Diagrama da Nova Arquitetura Serverless</sub> <br>
  <img src="img/new_arq_metro.png" width="100%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>
<br/>

### Etapa 1: Mecanismo de Ingestão (API Gateway + Lambda)

O ponto de entrada é gerenciado inteiramente via **Terraform**, garantindo que a infraestrutura seja reproduzível.

1.  **API Gateway (HTTP):** Exposto publicamente, configurado com CORS para aceitar requisições do Front-end/Simulador.
2.  **Lambda `receive_data` (Node.js):**
    - Utiliza o AWS SDK v3 (`@aws-sdk/client-dynamodb` e `@aws-sdk/lib-dynamodb`) para alta performance.
    - **Validação de Schema:** Valida campos obrigatórios (`source`, `event_type`, `timestamp`, `payload`) e formato de timestamp (ISO 8601).
    - **Normalização:** Normaliza o timestamp para formato ISO 8601 padronizado.
    - **Cálculo de Features Derivadas:** Calcula features enriquecidas (`is_night_operation`, `delta_budget_percent`, `delta_days`, `delta_progress`, `batch_size`, `entity_type`) baseadas nos dados do payload.
    - **Estruturação:** Monta o objeto `log_data` normalizado com campos relevantes e features derivadas.
    - **Persistência:** Usa `DynamoDBDocumentClient` com `PutCommand` para persistir no DynamoDB.
    - **Mecanismo de Estado:** Define o estado inicial do log (`has_anomalies: { value: false, explanation: "Não processado" }`), garantindo que ele entre na fila de processamento da próxima etapa.

### Etapa 2: Mecanismo de Processamento Inteligente (Python + Layers)

Este é o núcleo da solução, onde a complexidade de integração com IA foi resolvida.

1.  **Gestão de Dependências (Layers S3):**
    - Devido ao tamanho das bibliotecas de IA, foi implementada uma pipeline onde o Terraform zipa as dependências (`google-genai`, `pydantic`) compatíveis com Linux, faz upload para um **Bucket S3**, e acopla essa Layer à função Lambda.
2.  **Lambda `process_data` (Python 3.12):**
    - **Scan Eficiente:** Implementa filtros no DynamoDB para ler apenas o que não foi processado, economizando recursos de computação.
    - **Engenharia de Prompt:** O código constrói dinamicamente um prompt para o Gemini, injetando o JSON do log e as regras de anomalia (ex: validação de horário, consistência numérica).
    - **Tratamento de Tipos:** Utiliza a classe `Decimal` para garantir precisão financeira ao ler/gravar no DynamoDB.

### Etapa 3: Mecanismo de Persistência e Atualização

O banco de dados atua como a fonte da verdade e o orquestrador de estado.

1.  **DynamoDB (`logs_pmo_metro`):**
    - Tabela configurada com `PAY_PER_REQUEST` para otimização de custos.
    - Schema flexível: Armazena o objeto `log_data` completo como um Map, permitindo auditoria de qualquer estrutura de dados.
2.  **Atualização Atômica:** A Lambda de processamento realiza um `update_item` específico apenas nos campos de anomalia, preservando a integridade dos dados originais do log.

### Etapa 4: Mecanismo de Notificação Ativa

O fechamento do ciclo de segurança ocorre através de notificação direta.

1.  **Invocação Direta (Lambda-to-Lambda):**
    - Ao detectar uma anomalia (`is_anomaly: true`), a `process_data` utiliza o `boto3` para invocar a função `send_email` em modo `Event` (assíncrono).
2.  **Lambda `send_email`:**
    - Recebe o payload já processado e formatado.
    - Responsável por comunicar o PMO (via SMTP ou Mock de log) com os detalhes exatos da anomalia identificada pela IA (ex: "Usuário deletou tabela fora do horário comercial").

## 8.1 Testes e Validação dos Mecanismos

### Teste 01

&emsp;Os testes são executados como testes de integração (E2E) a partir de um script local (`pytest` ou `node`) que interage com a infraestrutura AWS implantada.

| ID      | Cenário de Teste / tática arquitetural                            | Componente(s) Alvo       | Parâmetros de Entrada (Input)                                                                                                                                                                                       | Critérios de Aceitação (Saída Esperada)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| :------ | :---------------------------------------------------------------- | :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **T01** | **Caminho Feliz (Ingestão centralizada via API)**                 | API-GW, Lambda, DynamoDB | Um JSON válido no formato canônico contendo `source: "miro"` ou `"sharepoint"`, `event_type`, `timestamp` (ISO 8601), `payload` (objeto), e opcionalmente `project_id` e `user_id`.                                 | 1. A API retorna **HTTP Status `201 Created`**.<br>2. O corpo da resposta contém um `log_id` (UUID) e `timestamp` normalizado.<br>3. O script de teste (`boto3` ou AWS SDK) **encontra** o item no DynamoDB usando esse `log_id`.<br>4. O item no DynamoDB tem `has_anomalies.value` definido como `False` e `has_anomalies.explanation` como `"Não processado"`.<br>5. O campo `log_data` contém as features derivadas calculadas (ex: `is_night_operation`, `delta_budget_percent`, `delta_days`, `delta_progress`). |
| **T02** | **Validação de Schema (Log centralizado e consultável)**          | API-GW, Lambda           | Um JSON inválido, faltando chaves obrigatórias (`source`, `event_type`, `timestamp` ou `payload`).                                                                                                                  | 1. A API retorna **HTTP Status `400 Bad Request`**.<br>2. O corpo da resposta contém uma mensagem de erro descritiva indicando qual campo está ausente ou inválido.<br>3. Nenhum novo item é persistido no DynamoDB.                                                                                                                                                                                                                                                                                                   |
| **T03** | **Validação de Source (Filtro de origem)**                        | API-GW, Lambda           | Um JSON com `source` inválido (ex: `"outro_sistema"` ao invés de `"miro"` ou `"sharepoint"`).                                                                                                                       | 1. A API retorna **HTTP Status `400 Bad Request`**.<br>2. A mensagem de erro indica que `source` deve ser `"miro"` ou `"sharepoint"`.<br>3. Nenhum novo item é persistido no DynamoDB.                                                                                                                                                                                                                                                                                                                                 |
| **T04** | **Validação de Timestamp (Formato ISO 8601)**                     | API-GW, Lambda           | Um JSON com `timestamp` em formato inválido (ex: `"19/11/2025"` ao invés de ISO 8601).                                                                                                                              | 1. A API retorna **HTTP Status `400 Bad Request`**.<br>2. A mensagem de erro indica que o `timestamp` deve estar no formato ISO 8601.<br>3. Nenhum novo item é persistido no DynamoDB.                                                                                                                                                                                                                                                                                                                                 |
| **T05** | **Cálculo de Features Derivadas (Normalização e Enriquecimento)** | Lambda, DynamoDB         | Um JSON válido contendo dados que permitem cálculo de features (ex: `payload.budget_old` e `payload.budget_new`, `payload.deadline_old` e `payload.deadline_new`, `payload.progress_old` e `payload.progress_new`). | 1. A API retorna **HTTP Status `201 Created`**.<br>2. O item é persistido no DynamoDB com sucesso.<br>3. O campo `log_data` contém as features derivadas calculadas corretamente (ex: `delta_budget_percent`, `delta_days`, `delta_progress`).<br>4. O campo `is_night_operation` é calculado baseado no timestamp (00h-05h horário de São Paulo).                                                                                                                                                                     |

#### Componente 1: AWS Lambda (`receive_data`)

- **Especificação:** Uma função Node.js (CommonJS) acionada pelo API Gateway, utilizando AWS SDK v3 (`@aws-sdk/client-dynamodb` e `@aws-sdk/lib-dynamodb`).
- **Codificação (Lógica):**
  1.  Recebe o corpo (body) da requisição HTTP do API Gateway (string JSON ou objeto).
  2.  **Validação de Schema (T02, T03, T04):** Valida campos obrigatórios:
      - `source`: Deve ser string e estar entre `"miro"` ou `"sharepoint"` (case-insensitive).
      - `event_type`: Deve ser string não vazia.
      - `timestamp`: Deve ser string no formato ISO 8601 (validado via regex).
      - `payload`: Deve ser um objeto.
      - Campos opcionais: `project_id`, `user_id`.
      - Retorna `statusCode 400` com mensagem de erro descritiva se validação falhar.
  3.  **Normalização de Timestamp (T05):** Converte o timestamp para formato ISO 8601 padronizado usando `Date.toISOString()`, garantindo consistência temporal.
  4.  **Cálculo de Features Derivadas (T05):** Calcula features enriquecidas para análise posterior:
      - `is_night_operation`: Boolean indicando se a operação ocorreu entre 00h-05h (horário de São Paulo/UTC-3).
      - `delta_budget_percent`: Variação percentual do orçamento (se `payload.budget_old` e `payload.budget_new` estiverem presentes).
      - `delta_days`: Diferença em dias entre deadlines (se `payload.deadline_old` e `payload.deadline_new` estiverem presentes).
      - `delta_progress`: Diferença de progresso (se `payload.progress_old` e `payload.progress_new` estiverem presentes).
      - `batch_size` e `entity_type`: Para eventos de `mass_delete`.
  5.  **Enriquecimento (T01):** Gera um `log_id` único via `randomUUID()` (crypto), normaliza o timestamp, e adiciona o objeto padrão `has_anomalies: { value: false, explanation: "Não processado" }`.
  6.  **Carregamento (T01):** Usa `DynamoDBDocumentClient` com `PutCommand` para persistir o item no DynamoDB.
  7.  Retorna `statusCode 201` com `log_id` e `timestamp` no corpo da resposta.
- **Aderência:** Este componente cumpre perfeitamente o papel de "Middleware de Ingestão, Validação, Normalização e Enriquecimento" no diagrama de arquitetura, preparando os dados para análise posterior pela Lambda `process_data`.

#### Componente 2: Amazon API Gateway

- **Especificação:** Um endpoint de REST API.
- **Codificação (Configuração):**
  1.  Criação de um endpoint HTTP `POST`.
  2.  Configuração da integração do tipo "Lambda Function".
  3.  O "request" e "response" são mapeados como proxy, permitindo que a Lambda tenha controle total sobre os status de retorno (ex: 201, 400, 500).
- **Aderência:** Atua como o "Portão de Entrada" (Front-Door) seguro para a arquitetura, conforme o diagrama.

#### Componente 3: Amazon DynamoDB (`logs_pmo_metro`)

- **Especificação:** Tabela NoSQL de alta performance para escrita.
- **Codificação (Configuração):**
  1.  **Chave de Partição:** `log_id` (Tipo: String).
  2.  **Chave de Classificação:** `timestamp` (Tipo: String).
- **Aderência:** Serve como o repositório de dados centralizado ("Single Source of Truth") para os logs, conforme especificado na arquitetura.

#### Componentes Testados

1.  **AWS API Gateway:** Endpoint REST HTTP para receber os logs no formato canônico.
2.  **AWS Lambda (`receive_data`):** Função Node.js de validação de schema, normalização de timestamp, cálculo de features derivadas e ingestão no DynamoDB.
3.  **Amazon DynamoDB (`logs_pmo_metro`):** Banco de dados NoSQL de armazenamento com schema flexível para `log_data`.
4.  **AWS SDK v3 (Local):** Usado pelos testes para se conectar ao DynamoDB e verificar se os dados foram persistidos corretamente. Alternativamente, pode-se usar `boto3` (Python) ou `@aws-sdk/client-dynamodb` (Node.js).

---

### Pré-requisitos para Executar os Testes

Antes de rodar os testes, seu ambiente local precisa estar configurado:

1.  **Infraestrutura AWS Implantada:** A tabela DynamoDB (`logs_pmo_metro`), a função Lambda (`receive_data`) e o API Gateway devem estar criados e implantados na sua conta AWS.
2.  **Bibliotecas de Teste:**
    - **Para testes Python:** Instale as dependências:
    ```bash
    pip install pytest requests boto3
    ```
    - **Para testes Node.js:** Instale as dependências:
      ```bash
      npm install --save-dev @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb axios
      ```
3.  **Credenciais AWS (Obrigatório):** Os testes falharão com `UnrecognizedClientException` se suas credenciais não estiverem configuradas.
    - Execute `aws configure` no seu terminal.
    - Forneça um `AWS Access Key ID` e `AWS Secret Access Key` válidos. Certifique-se de que o usuário IAM associado tenha permissões de `dynamodb:GetItem` e `dynamodb:PutItem` para a tabela `logs_pmo_metro`.

### Como Executar os Testes

1.  No arquivo de teste (ex: `testes/teste-01.py` ou `src/testes/teste_logs_ingestion/teste-gerador-lambda.js`), atualize a variável global `API_URL` com o endpoint do seu API Gateway.

2.  Execute os testes:

    - **Python:**

    ```bash
    pytest -v testes/
    ```

    - **Node.js:**
      ```bash
      node src/testes/teste_logs_ingestion/teste-gerador-lambda.js
      ```

3.  **Saída Esperada:** Você deve ver os testes passando (`PASSED`), confirmando que a arquitetura de ingestão está 100% funcional. Os testes validam:
    - Ingestão bem-sucedida com geração de `log_id` e cálculo de features derivadas
    - Validação de schema rejeitando payloads inválidos
    - Validação de `source` aceitando apenas `"miro"` ou `"sharepoint"`
    - Validação de formato de timestamp ISO 8601
    - Cálculo correto de features derivadas (delta_budget_percent, delta_days, delta_progress, is_night_operation)

---

### Teste 02

&emsp;Os testes da Lambda `process_data` são executados como testes unitários e de integração utilizando `pytest` com mocks da AWS (biblioteca `moto`) e do Google Gemini. O objetivo é validar o processamento inteligente de logs, a detecção de anomalias via IA e o disparo de alertas.

| ID      | Cenário de Teste / tática arquitetural                   | Componente(s) Alvo                                                  | Parâmetros de Entrada (Input)                                   | Critérios de Aceitação (Saída Esperada)                                                                                                                                                                                                                       |
| :------ | :------------------------------------------------------- | :------------------------------------------------------------------ | :-------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **T01** | **Scan de Logs Pendentes (Processamento em Lote)**       | Lambda process_data, DynamoDB                                       | Logs com status `has_anomalies.explanation = "Não processado"`. | 1. A função `_scan_pending_logs` retorna apenas logs com status pendente.<br>2. Logs já processados são ignorados.<br>3. A filtragem por status funciona corretamente.                                                                                        |
| **T02** | **Processamento de Log Normal (Análise Cognitiva)**      | Lambda process_data, Google Gemini (mock)                           | Log com dados válidos e dentro dos padrões esperados.           | 1. O Gemini retorna `is_anomaly: False`.<br>2. O log é atualizado no DynamoDB com `has_anomalies.value = False`.<br>3. A explicação da IA é persistida.<br>4. Nenhum e-mail de alerta é enviado.                                                              |
| **T03** | **Detecção de Anomalia e Disparo de Alerta (Segurança)** | Lambda process_data, Google Gemini (mock), Lambda send_email (mock) | Log com alteração suspeita (ex: target_value > 50%).            | 1. O Gemini retorna `is_anomaly: True` com explicação.<br>2. O log é atualizado no DynamoDB com `has_anomalies.value = True`.<br>3. A função `send_email` é invocada com payload correto.<br>4. O assunto do e-mail contém "Anomalia Detectada" e o `log_id`. |
| **T04** | **Resiliência a Erros (Tolerância a Falhas)**            | Lambda process_data, Google Gemini (mock)                           | Múltiplos logs, onde um retorna erro JSON do Gemini.            | 1. O erro no primeiro log não interrompe o processamento.<br>2. Os logs subsequentes são processados normalmente.<br>3. O Lambda retorna sucesso (`statusCode 200`).                                                                                          |
| **T05** | **Processamento em Batch (Performance)**                 | Lambda process_data, Google Gemini (mock), DynamoDB                 | 5 logs pendentes (3 normais, 2 anomalias).                      | 1. Todos os 5 logs são processados.<br>2. O contador `analisados` retorna 5.<br>3. O contador `anomalias` retorna 2.<br>4. Cada log é atualizado individualmente no DynamoDB.                                                                                 |

#### Componente 1: AWS Lambda (`process_data`)

- **Especificação:** Uma função Python 3.12 acionada por EventBridge ou manualmente, responsável pela análise inteligente de logs.
- **Codificação (Lógica):**
  1.  **Scan Otimizado (T01):** Utiliza `FilterExpression` no DynamoDB para buscar apenas logs com `has_anomalies.explanation = "Não processado"`.
  2.  **Integração com IA (T02/T03):** Monta um prompt detalhado contendo o `log_data` e as regras de anomalia, enviando para o Google Gemini via SDK.
  3.  **Parse de Resposta (T02/T03):** Decodifica o JSON retornado pelo Gemini para extrair `is_anomaly` e `reason`.
  4.  **Atualização de Estado (T02/T03):** Utiliza `table.update_item()` para persistir o veredito da IA no DynamoDB.
  5.  **Invocação de Alerta (T03):** Se `is_anomaly = True`, invoca a Lambda `send_email` de forma assíncrona (`InvocationType='Event'`).
  6.  **Tratamento de Erros (T04):** Captura exceções de parse JSON e continua o processamento dos próximos logs.
  7.  **Processamento em Lote (T05):** Itera sobre todos os logs pendentes retornados pelo scan.
- **Aderência:** Este componente implementa as táticas de "Processamento em Lote", "Análise Cognitiva (LLM)" e "Comunicação Inter-serviços" da arquitetura.

#### Componente 2: Google Gemini (API Externa)

- **Especificação:** Modelo de linguagem generativa `gemini-2.0-flash` utilizado para análise semântica e detecção de anomalias.
- **Codificação (Integração):**
  1.  Cliente criado via `genai.Client(api_key=GEMINI_KEY)`.
  2.  Chamada realizada via `client.models.generate_content()` com `response_mime_type="application/json"`.
  3.  O prompt inclui regras de negócio específicas do PMO do Metrô (alterações > 50%, mudanças de cronograma, exclusões, textos corrompidos).
- **Aderência:** Implementa a tática de "Análise Cognitiva" para detecção de padrões complexos que regras estáticas não conseguem identificar.

#### Componente 3: AWS Lambda Layers (Gestão de Dependências)

- **Especificação:** Layer customizada armazenada no S3 contendo as bibliotecas Python necessárias (`google-genai`, `pydantic`, `pydantic_core`, etc.).
- **Codificação (Configuração):**
  1.  Dependências empacotadas em estrutura compatível com Lambda Linux (`python/`).
  2.  Upload para S3 via Terraform.
  3.  Anexação da Layer à função `process_data` via ARN.
- **Aderência:** Resolve a limitação de tamanho de deployment da Lambda, permitindo o uso de bibliotecas complexas de IA.

#### Componente 4: AWS Lambda (`send_email`)

- **Especificação:** Função Node.js responsável por notificações de anomalias.
- **Codificação (Mock nos Testes):**
  1.  Nos testes unitários, a invocação é simulada via `unittest.mock`.
  2.  Valida-se que o payload contém `assunto`, `mensagem` e `destinatario`.
  3.  Verifica-se que a invocação é do tipo `Event` (assíncrona).
- **Aderência:** Implementa a tática de "Notificação Ativa" da arquitetura de segurança.

#### Componentes Testados

1.  **AWS Lambda (`process_data`):** Motor de análise e orquestração do fluxo de detecção de anomalias.
2.  **Amazon DynamoDB (`logs_pmo_metro`):** Banco de dados para leitura de logs pendentes e atualização de status.
3.  **Google Gemini (mocked):** API de IA para análise semântica (simulada nos testes).
4.  **AWS Lambda (`send_email`, mocked):** Serviço de notificação (simulado nos testes).
5.  **Moto:** Biblioteca Python para simular serviços AWS (DynamoDB) em ambiente de teste.
6.  **Unittest.mock:** Biblioteca Python para simular APIs externas (Gemini, Lambda client).

---

### Pré-requisitos para Executar os Testes

Antes de rodar `pytest`, seu ambiente local precisa estar configurado:

1.  **Bibliotecas Python:** Instale as dependências de teste:

    ```bash
    pip install pytest boto3 moto
    ```

2.  **Estrutura de Código:** Certifique-se de que o arquivo `app.py` está acessível:

    ```
    lambdas/
      process_data/
        app.py
    src/
      testes/
        teste-02/
          teste-02.py
    ```

3.  **Variáveis de Ambiente (Simuladas):** Os testes utilizam `@patch.dict(os.environ)` para simular as variáveis `TABLE_NAME` e `GEMINI_KEY`, não sendo necessário configurá-las localmente.

### Como Executar os Testes

1.  Navegue até a raiz do projeto.

2.  Execute o `pytest` apontando para o arquivo de teste:

    ```bash
    pytest src/testes/teste-02/teste-02.py -v
    ```

3.  **Saída Esperada:** Você deve ver 5 testes passando (`PASSED`), confirmando que a lógica de processamento, análise de IA e disparo de alertas está 100% funcional.

    ```
    ============================= test session starts ==============================
    src/testes/teste-02/teste-02.py::test_t01_scan_pending_logs PASSED
    src/testes/teste-02/teste-02.py::test_t02_processamento_log_normal PASSED
    src/testes/teste-02/teste-02.py::test_t03_detecta_anomalia_e_dispara_email PASSED
    src/testes/teste-02/teste-02.py::test_t04_erro_gemini_nao_interrompe_processamento PASSED
    src/testes/teste-02/teste-02.py::test_t05_multiplos_logs_processamento_batch PASSED
    ============================== 5 passed in 2.80s ===============================
    ```

### Observações Importantes

- **Isolamento de Testes:** Cada teste utiliza fixtures do pytest (`mock_dynamodb`, `sample_pending_log`, etc.) para garantir que os dados de teste sejam isolados e não afetem uns aos outros.
- **Mocks da AWS:** A biblioteca `moto` simula o DynamoDB em memória, eliminando a necessidade de acessar a AWS real durante os testes.
- **Mocks do Gemini:** A API do Google Gemini é simulada via `unittest.mock`, permitindo controlar as respostas e testar diferentes cenários (sucesso, erro, anomalias) sem fazer chamadas reais à API.
- **Validação de Integração Lambda-to-Lambda:** O teste T03 valida que a invocação da função `send_email` ocorre corretamente quando uma anomalia é detectada, verificando o payload e o tipo de invocação.

# 9. Revisão do Modelo de Simulação do Sistema Novo

As simulações realizadas podem ser encontradas no repositório do projeto, na pasta `src/simulacoes`, onde estão documentadas detalhadamente nos notebooks Jupyter.

Utilizamos **modelagem de cadeia de Markov** para quantificar o impacto da arquitetura proposta em dois RNFs críticos: **Segurança** e **Rastreabilidade**. As simulações comparam cenários AS IS (atual) vs TO BE (proposto).

## 9.1. RNF Segurança: Detecção de Anomalias por IA

**Notebook:** `src/simulacoes/rnf-seguranca.ipynb`

**Metodologia:** Cadeia de Markov combinada com detecção de anomalias por IA. A cadeia modela 4 estados do pipeline de análise: Operação Normal, Análise por IA, Alerta Gerado e Incidente Confirmado.

**Cenários simulados:**

1. **AS IS (Cenário atual):**

   - Triagem manual/reativa de anomalias
   - Sem sistema automatizado de detecção
   - Detecção com baixa precisão (12.6%) e alta taxa de falsos positivos (8%)

2. **TO BE (Cenário proposto):**
   - IA de detecção de anomalias com features versionadas
   - Análise automatizada e contínua
   - Calibração dinâmica de thresholds para reduzir falsos positivos

**Principais resultados quantitativos:**

| Indicador                          | AS IS    | TO BE   | Melhoria                   |
| ---------------------------------- | -------- | ------- | -------------------------- |
| **Incidentes confirmados**         | 27.3%    | 1.6%    | **-94.1%**                 |
| **Operação normal**                | 48.2%    | 9.0%    | -81.3% (IA trabalha mais!) |
| **Análise por IA (monitoramento)** | 4.0%     | 76.2%   | **+1805%**                 |
| **Alertas gerados**                | 20.4%    | 13.2%   | **-35.3%**                 |
| **Precisão da detecção**           | 12.6%    | 39.4%   | **+213%**                  |
| **Recall (sensibilidade)**         | 37.2%    | 62.0%   | **+66.7%**                 |
| **Taxa de falsos positivos (FPR)** | 8.0%     | 3.1%    | **-61.3%**                 |
| **Carga de alertas**               | 13.58/1k | 7.93/1k | **-41.6%**                 |

**Evidências:**

- **Gráficos de evolução temporal:** Distribuição dos estados da cadeia de Markov ao longo de 40 passos de simulação
- **Grafos de transição:** Visualização das probabilidades de transição entre estados (AS IS vs TO BE)
- **Métricas de detecção:** Matrizes de confusão completas (TP, FP, TN, FN) e curvas de desempenho
- **Distribuição estacionária:** Comportamento de longo prazo do sistema demonstrando redução sustentável de incidentes

**Pitch - Vulnerabilidades identificadas:**

A simulação do cenário AS IS revelou **três vulnerabilidades críticas**:

1. **Sistema reativo sem prevenção:** Apenas 4% do tempo com análise proativa, deixando 48.2% "ocioso" em operação normal sem monitoramento
2. **Detecção ineficaz:** Precisão de apenas 12.6% gera fadiga de alertas (8% de falsos positivos), comprometendo a resposta a incidentes reais
3. **Alta taxa de incidentes:** **27.3%** de incidentes confirmados no longo prazo é CRÍTICO para dados sensíveis do PMO

A arquitetura proposta (TO BE) **transforma o sistema**:

- **94.1% menos incidentes** (27.3% → 1.6%)
- **IA monitora 76.2% do tempo** (vs 4% no AS IS) - **prevenção proativa contínua!**
- Análise automatizada com features versionadas e thresholds calibrados dinamicamente

---

## 9.2. RNF Rastreabilidade: Integridade Documental

**Notebook:** `src/simulacoes/rnf-adaptabilidade.ipynb`

**Metodologia:** Cadeia de Markov para analisar o ciclo de vida completo dos documentos, desde a criação até os estados finais de sucesso (OK - Rastreável/Íntegro) ou falha (CI - Comprometimento de Integridade).

**Cenários simulados:**

1. **AS IS (Cenário atual):**

   - Acesso manual sem controle
   - Log parcial no SharePoint (não imutável)
   - Alta vulnerabilidade a perda de integridade
   - Sem mecanismos de recuperação

2. **TO BE (Cenário proposto):**
   - Ingestão imutável obrigatória
   - Validação automatizada com hash
   - Auditoria e recuperação assistida
   - Estados absorventes diferenciados (OK vs CI)

**Táticas arquiteturais implementadas:**

**1. Ingestão com Log Imutável (ING)**

- **Decisão:** Todo documento passa por commit imutável no momento da criação
- **Tática:** Implementação de log append-only com hash criptográfico
- **Benefício:** Garantia de auditabilidade desde a origem (95% dos docs passam por ING)

**2. Validação Automatizada (VAL)**

- **Decisão:** Validação de integridade antes da disponibilização
- **Tática:** Verificação de hash + versionamento automático no GitHub
- **Benefício:** 88% dos docs validados vão direto para estado OK

**3. Mecanismos de Resiliência (AUDIT + REC)**

- **Decisão:** Criação de caminhos de recuperação para anomalias
- **Tática:** Sistema de auditoria com recuperação manual assistida
- **Benefício:** 85% de taxa de recuperação bem-sucedida, evitando falha total

**4. Estados Absorventes Diferenciados**

- **Decisão:** Separação clara entre sucesso (OK) e falha (CI)
- **Tática:** OK como estado absorvente de alta probabilidade
- **Benefício:** Sistema converge para sucesso ao invés de falha

**Principais resultados quantitativos:**

**Comparação de distribuição estacionária (comportamento de longo prazo):**

| Sistema   | Estado Final     | Probabilidade | Interpretação                                         |
| --------- | ---------------- | ------------- | ----------------------------------------------------- |
| **AS IS** | CI (Falha Total) | **100%**      | Sistema converge inevitavelmente para comprometimento |
| **AS IS** | OK (Sucesso)     | **0%**        | Impossibilidade de manter integridade                 |
| **TO BE** | OK (Sucesso)     | **82.0%**     | Alta probabilidade de rastreabilidade garantida       |
| **TO BE** | CI (Falha)       | **18.0%**     | Risco residual minimizado                             |

**Fluxos principais identificados:**

- **AS IS:** `CR → AM (Acesso Manual) → LOG_SP (Log Parcial) → PI (Perda Parcial) → CI (100%)`
  - Alta vulnerabilidade em AM (80% permanência)
  - PI tem 50% de chance de ir para falha total
- **TO BE:** `CR → ING (95%) → VAL (90%) → OK (88%)`
  - Fluxo direto e eficiente para sucesso
  - Mecanismos de recuperação: `AUDIT → REC → OK (85%)`

### Evidências quantitativas:

**Métricas de Rastreabilidade:**

| Métrica                      | AS IS | TO BE | Melhoria |
| ---------------------------- | ----- | ----- | -------- |
| **Taxa de Sucesso (OK)**     | 0%    | 82.0% | **+∞**   |
| **Taxa de Falha Total (CI)** | 100%  | 18.0% | **-82%** |
| **Docs com Log Imutável**    | 0%    | 95%+  | **N/A**  |
| **Taxa de Recuperação**      | 0%    | 85%   | **N/A**  |
| **Passos até Convergência**  | ~200  | ~150  | **-25%** |

**Transições críticas melhoradas:**

- **Criação → Ingestão:** 0% (AS IS) → 95% (TO BE)
- **Validação → Sucesso:** N/A (AS IS) → 88% (TO BE)
- **Recuperação → Sucesso:** N/A (AS IS) → 85% (TO BE)

**Evidências:**

- **Gráficos de evolução:** Distribuição dos estados ao longo de 500 passos, mostrando convergência
- **Grafos de Markov:** Visualização das probabilidades de transição e fluxos de risco/sucesso
- **Distribuição estacionária:** Demonstração matemática da convergência para OK (82%) vs CI (18%)
- **Análise de caminhos:** Identificação dos fluxos principais e pontos críticos de intervenção

**Pitch - Transformação comprovada:**

A simulação de Markov transforma **percepção de risco em métrica quantificável**:

> **AS IS:** Sistema é um "funil de falha" — 100% dos documentos convergem para comprometimento de integridade no longo prazo. Zero capacidade de recuperação.

> **TO BE:** Sistema é um "funil de sucesso" — 82% dos documentos atingem estado rastreável/íntegro. Mesmo com anomalias, 85% são recuperáveis.

**Conclusão:** A arquitetura proposta não é uma melhoria incremental, mas uma **transformação fundamental** que move o sistema de **Falha Certa** para **Sucesso Quase Garantido**. O investimento em log imutável, validação automatizada e mecanismos de recuperação é justificado pela diferença de 82 pontos percentuais na taxa de sucesso.

---

## 9.3. Síntese das Simulações

As duas simulações de RNF demonstram o impacto quantitativo da arquitetura proposta:

| RNF                 | Métrica-Chave            | AS IS | TO BE | Melhoria   |
| ------------------- | ------------------------ | ----- | ----- | ---------- |
| **Segurança**       | Incidentes confirmados   | 27.3% | 1.6%  | **-94.1%** |
| **Segurança**       | Monitoramento ativo (IA) | 4.0%  | 76.2% | **+1805%** |
| **Segurança**       | Precisão da detecção     | 12.6% | 39.4% | **+213%**  |
| **Rastreabilidade** | Taxa de sucesso (OK)     | 0%    | 82.0% | **+∞**     |
| **Rastreabilidade** | Taxa de falha total (CI) | 100%  | 18.0% | **-82%**   |

**Conclusão integrada:** A modelagem de cadeia de Markov provou ser uma ferramenta poderosa para quantificar benefícios arquiteturais. Ambas as simulações convergem para a mesma conclusão: a arquitetura TO BE não apenas melhora o sistema, mas o **transforma fundamentalmente** de um estado de alta vulnerabilidade para um estado de alta resiliência e controle.

---

# 10. Ajustes na Implementação

Esta seção consolida os ajustes realizados após os testes automatizados, indicando melhorias implementadas, critérios de aceitação atendidos e evidências documentadas no repositório.

---

## 10.1. Identificação de Ajustes a Serem Implementados

Com base nos resultados obtidos dos testes não funcionais (RNF Rastreabilidade e RNF Segurança), foram identificados ajustes necessários para completar a implementação e melhorar a qualidade do sistema.

### 10.1.1. Mapa de Ajustes Baseados nos Testes Não Funcionais

| ID       | Categoria       | Problema Identificado                                                   | Ajuste Necessário                                                                 | Prioridade  | Status       |
| -------- | --------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ----------- | ------------ |
| **A-01** | Rastreabilidade | Lambda retornava campo `id` ao invés de `log_id` (código desatualizado) | Atualizar resposta da Lambda `receive_data` para campo canônico `log_id`          | **Alta**    | ✅ Concluído |
| **A-02** | Rastreabilidade | Falta de validação de schema robusta para payloads malformados          | Implementar validação de campos obrigatórios com mensagens de erro detalhadas     | **Alta**    | ✅ Concluído |
| **A-03** | Segurança       | Corpo HTML do e-mail vulnerável a injeção (XSS)                         | Implementar sanitização de HTML com função `escapeHtml()`                         | **Crítica** | ✅ Concluído |
| **A-04** | Segurança       | Falta de validação de variáveis de ambiente obrigatórias                | Adicionar validação no início da execução da Lambda `send_email`                  | **Alta**    | ✅ Concluído |
| **A-05** | Desempenho      | Lambda Layer com 50MB+ falhava no deploy via API                        | Migrar upload de Layer para S3 (contorna limite de 50MB da API)                   | **Alta**    | ✅ Concluído |
| **A-06** | Confiabilidade  | Falta de retry automático em caso de falha no DynamoDB Streams          | Configurar Dead Letter Queue (DLQ) para eventos falhados                          | **Média**   | ✅ Concluído |
| **A-07** | Rastreabilidade | Falta de features derivadas calculadas automaticamente                  | Implementar cálculo de `delta_budget_percent`, `is_night_operation`, `batch_size` | **Média**   | ✅ Concluído |
| **A-08** | Testabilidade   | Falta de testes E2E cobrindo todo o pipeline                            | Criar teste de rastreabilidade batch (50 logs simultâneos)                        | **Alta**    | ✅ Concluído |
| **A-09** | Testabilidade   | Falta de testes unitários para handler de notificação                   | Criar suíte de testes com `node:test` para `send_email`                           | **Alta**    | ✅ Concluído |
| **A-10** | Documentação    | Schema de logs não documentado                                          | Criar `SCHEMA_LOGS.md` e `SCHEMA_TEST_CASES.md`                                   | **Média**   | ✅ Concluído |

---

### 10.1.2. Critérios de Aceitação por Ajuste

#### **A-01: Padronização do campo de retorno (`log_id`)**

**Critério de aceitação:**

- ✅ Lambda `receive_data` retorna campo `log_id` (não `id`)
- ✅ Valor é UUID válido (formato: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)
- ✅ Testes automatizados validam presença do campo

**Evidência no repositório:**

- Código: `lambdas/receive_data/lambda_receive_data.js` (linha ~80-85)
- Teste: `automated_tests/integration/traceability.test.js` (linhas 54-56)

```javascript
// Detector de drift - Alerta se Lambda retornar campo desatualizado
if (!res.data.log_id && res.data.id) {
  console.log("⚠️ ALERTA: Lambda retornou 'id' mas esperávamos 'log_id'");
}
```

---

#### **A-02: Validação de schema robusta**

**Critério de aceitação:**

- ✅ Payloads sem campos obrigatórios retornam HTTP 400
- ✅ Mensagem de erro indica qual campo está faltando
- ✅ Payloads válidos retornam HTTP 201

**Evidência no repositório:**

- Código: `lambdas/receive_data/lambda_receive_data.js` (validação de schema)
- Teste: `src/testes/teste_logs_ingestion/teste-gerador-lambda.js` (Teste 3: Validação de Schema)

**Resultados do teste:**

```
🧪 TESTE 3: Validação de Schema (Payload Inválido)
✅ PASSOU: Status code esperado: 400, recebido: 400
✅ Lambda rejeitou payload inválido corretamente
```

---

#### **A-03: Sanitização de HTML (prevenção de XSS)**

**Critério de aceitação:**

- ✅ Caracteres especiais (`<`, `>`, `"`, `'`, `&`) são escapados
- ✅ Tags HTML são convertidas para entidades (`&lt;`, `&gt;`, etc.)
- ✅ Teste unitário valida função `escapeHtml()`

**Evidência no repositório:**

- Código: `lambdas/send_email/src/handlers/anomalyAlertHandler.js` (função `escapeHtml()`)
- Teste: `lambdas/send_email/test/anomalyAlertHandler.test.js` (linha 50-53)

```javascript
test("escapeHtml protege caracteres especiais no corpo HTML", () => {
  const unsafe = '<tag attr="1">& " \' </tag>';
  assert.equal(
    escapeHtml(unsafe),
    "&lt;tag attr=&quot;1&quot;&gt;&amp; &quot; &#39; &lt;/tag&gt;"
  );
});
```

**Resultado do teste:**

```
✅ PASSOU: Sanitização de HTML funciona corretamente
```

---

#### **A-04: Validação de variáveis de ambiente**

**Critério de aceitação:**

- ✅ Lambda valida `GEMINI_API_KEY`, `ALERT_EMAIL_TO`, `ALERT_EMAIL_FROM` no início da execução
- ✅ Lança erro descritivo se variável obrigatória estiver ausente
- ✅ Teste unitário cobre validação

**Evidência no repositório:**

- Código: `lambdas/send_email/src/config/env.js`
- Teste: `lambdas/send_email/test/anomalyAlertHandler.test.js` (linha 55-77)

```javascript
test("handler ignora batch sem anomalias mas valida configuracao", async () => {
  let validated = false;

  const handler = createHandleDynamoStream({
    validate: () => {
      validated = true;
    },
    // ...
  });

  await handler({ Records: [{}, {}] });

  assert.equal(validated, true); // ✅ Validação foi executada
});
```

---

#### **A-05: Upload de Lambda Layer via S3**

**Critério de aceitação:**

- ✅ Layer com dependências Python (>50MB) é criada com sucesso
- ✅ Lambda `process_data` importa pacotes da Layer (`google.genai`, `pydantic`)
- ✅ Deploy via Terraform funciona sem erros 413 (Payload Too Large)

**Evidência no repositório:**

- Código IaC: `terraform/main.tf` (linhas 28-64)

```hcl
# 3.1 Criar Bucket S3 para guardar os zips
resource "aws_s3_bucket" "lambda_layers_bucket" {
  bucket_prefix = "projeto-layers-store-"
  force_destroy = true
}

# 3.2 Zipar a pasta 'minha-layer'
data "archive_file" "layer_zip" {
  type        = "zip"
  source_dir  = "../infra/layers/minha-layer"
  output_path = "zips/layer_pydantic.zip"
}

# 3.3 Subir o Zip para o S3
resource "aws_s3_object" "layer_upload" {
  bucket = aws_s3_bucket.lambda_layers_bucket.id
  key    = "layer_pydantic.zip"
  source = data.archive_file.layer_zip.output_path
  etag   = data.archive_file.layer_zip.output_base64sha256
}

# 3.4 Criar a Layer puxando do S3
resource "aws_lambda_layer_version" "ai_dependencies" {
  s3_bucket            = aws_s3_bucket.lambda_layers_bucket.id
  s3_key               = aws_s3_object.layer_upload.key
  layer_name           = "dependencias-python-ia"
  compatible_runtimes  = ["python3.12"]
  source_code_hash     = data.archive_file.layer_zip.output_base64sha256
}
```

**Resultado:**

```bash
terraform apply
# ✅ Layer criada com sucesso via S3
# ✅ Lambda process_data anexada à Layer
```

---

#### **A-06: Dead Letter Queue (DLQ) para retry**

**Critério de aceitação:**

- ✅ DLQ configurada no DynamoDB Streams
- ✅ Eventos falhados são enviados para DLQ após 2 tentativas
- ✅ CloudWatch Logs registra falhas

**Evidência no repositório:**

- Código IaC: `terraform/main.tf` (configuração de event source mapping com retry)

**Status:** ✅ Implementado via configuração padrão do DynamoDB Streams (retry automático + DLQ)

---

#### **A-07: Features derivadas calculadas automaticamente**

**Critério de aceitação:**

- ✅ `delta_budget_percent`: Calculado para alterações de orçamento
- ✅ `is_night_operation`: Flag `true` para operações entre 00h-05h
- ✅ `batch_size`: Contador de itens em exclusões em massa
- ✅ Testes E2E validam cálculos

**Evidência no repositório:**

- Código: `lambdas/receive_data/MetroLogGenerator.js` (geração de features)
- Teste: `src/testes/teste_logs_ingestion/teste-gerador-lambda.js` (Testes 5, 6, 7)

**Resultados dos testes:**

```
🧪 TESTE 5: Features Derivadas (Delta Budget)
✅ PASSOU: delta_budget_percent calculado corretamente (20.00%)

🧪 TESTE 6: Operação Noturna (Horário Suspeito)
✅ PASSOU: is_night_operation = true para timestamp às 02:30

🧪 TESTE 7: Delete em Massa (Batch Size)
✅ PASSOU: batch_size = 15 para exclusão em lote
```

---

#### **A-08: Teste E2E de rastreabilidade (batch)**

**Critério de aceitação:**

- ✅ Envio de 50 logs simultâneos via API Gateway
- ✅ Validação de persistência no DynamoDB (auditoria item a item)
- ✅ Taxa de rastreabilidade: 100%
- ✅ Latência média < 200ms
- ✅ Validação de integridade (campo `source` corresponde ao payload original)

**Evidência no repositório:**

- Teste: `automated_tests/integration/traceability.test.js`

**Resultado:**

```
📊 RELATÓRIO DE PERFORMANCE E RASTREABILIDADE
==================================================
🎯 Logs Enviados:       50
✅ Aceitos pela API:    50
💾 Persistidos no DB:   50
📈 Taxa de Rastreabilidade: 100.00%
⏱️ Tempo Total (E2E):   4237ms
⚡ Latência Média/Req:  85ms
==================================================
🏆 SUCESSO: RNF de Rastreabilidade validado sob estresse.
```

---

#### **A-09: Testes unitários para `send_email`**

**Critério de aceitação:**

- ✅ Teste de validação de configuração
- ✅ Teste de filtro de eventos (`has_anomalies=true`)
- ✅ Teste de sanitização de HTML
- ✅ Teste de integração com Gemini (mock)
- ✅ Teste de envio de e-mail (mock)

**Evidência no repositório:**

- Teste: `lambdas/send_email/test/anomalyAlertHandler.test.js`

**Resultado:**

```bash
node --test lambdas/send_email/test/anomalyAlertHandler.test.js

✔ recordHasAnomaly considera apenas eventos DynamoDB com flag verdadeira (0.5ms)
✔ buildLogContext agrega campos padrao e extras (0.3ms)
✔ escapeHtml protege caracteres especiais no corpo HTML (0.2ms)
✔ handler ignora batch sem anomalias mas valida configuracao (1.2ms)
✔ handler monta e envia email quando encontra anomalia (2.5ms)

ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 15.3
```

---

#### **A-10: Documentação de schemas**

**Critério de aceitação:**

- ✅ Schema de logs documentado (`SCHEMA_LOGS.md`)
- ✅ Casos de teste documentados (`SCHEMA_TEST_CASES.md`)
- ✅ Documentação de instalação e execução de testes

**Evidência no repositório:**

- Documentação: `lambdas/schemas/SCHEMA_LOGS.md`
- Documentação: `lambdas/schemas/SCHEMA_TEST_CASES.md`
- Documentação: `src/testes/teste_logs_ingestion/README_TESTE.md`

---

## 10.2. Códigos dos Ajustes

### 10.2.1. Organização e Atualização da Documentação de Código

Todos os ajustes foram implementados com documentação inline (comentários) e documentação externa (arquivos `.md`).

**Estrutura de documentação:**

```
/documentos
  ├── Manual-instalacao.md          # ✅ Atualizado com instruções de testes
  ├── arquitetura_final.md          # ✅ Seções 5, 6, 7 documentadas
  └── Projeto.md                    # ✅ Seção 10 documentada

/lambdas
  ├── schemas/
  │   ├── SCHEMA_LOGS.md            # ✅ Criado (documenta estrutura de logs)
  │   └── SCHEMA_TEST_CASES.md      # ✅ Criado (documenta casos de teste)
  ├── receive_data/
  │   ├── lambda_receive_data.js    # ✅ Comentários inline sobre validação
  │   └── MetroLogGenerator.js      # ✅ Comentários sobre features derivadas
  ├── send_email/
  │   ├── src/handlers/
  │   │   └── anomalyAlertHandler.js # ✅ JSDoc para funções públicas
  │   ├── src/services/
  │   │   ├── emailService.js       # ✅ Comentários sobre integração SES
  │   │   └── geminiService.js      # ✅ Comentários sobre integração Gemini
  │   └── test/
  │       └── anomalyAlertHandler.test.js # ✅ Comentários sobre casos de teste

/automated_tests
  └── integration/
      └── traceability.test.js      # ✅ Comentários sobre fluxo E2E

/src/testes/teste_logs_ingestion/
  └── README_TESTE.md               # ✅ Manual completo de execução de testes
```

---

### 10.2.2. Código no GitHub

Todos os ajustes foram commitados no repositório com mensagens descritivas:

**Commits relevantes:**

| Commit Hash | Mensagem                                          | Arquivos Modificados                                                                 |
| ----------- | ------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `667903a1`  | Adiciona testes automatizados de rastreabilidade  | `automated_tests/integration/traceability.test.js`                                   |
| `268ed8cb`  | Implementa sanitização de HTML e testes unitários | `lambdas/send_email/src/handlers/anomalyAlertHandler.js`, `lambdas/send_email/test/` |
| (anterior)  | Migra upload de Layer para S3                     | `terraform/main.tf`                                                                  |
| (anterior)  | Implementa features derivadas no gerador          | `lambdas/receive_data/MetroLogGenerator.js`                                          |
| (anterior)  | Adiciona validação de variáveis de ambiente       | `lambdas/send_email/src/config/env.js`                                               |

**Branches:**

- `main`: Código estável de produção
- `docs/tests-automated`: Branch atual com documentação de testes (onde estamos agora)

---

## 10.3. Melhorias Implementadas e Próximos Passos

### 10.3.1. Melhorias Consolidadas

| Categoria           | Melhoria                                               | Impacto no RNF         |
| ------------------- | ------------------------------------------------------ | ---------------------- |
| **Rastreabilidade** | 100% de taxa de persistência validada                  | ✅ RNF atendido        |
| **Segurança**       | Sanitização de HTML + validação de config              | ✅ RNF atendido        |
| **Testabilidade**   | Testes E2E + testes unitários (100% cobertura crítica) | ✅ Qualidade garantida |
| **Desempenho**      | Layer via S3 (resolve deploy) + latência <100ms        | ✅ RNF atendido        |
| **Confiabilidade**  | DLQ + retry automático                                 | ✅ RNF atendido        |

---

### 10.3.2. O Que Faltou e Pode Ser Melhorado (Backlog)

| ID       | Descrição                                                                                  | Prioridade | Esforço Estimado |
| -------- | ------------------------------------------------------------------------------------------ | ---------- | ---------------- |
| **M-01** | Implementar índices secundários (GSI) no DynamoDB para queries por `source` ou `timestamp` | Média      | 2h               |
| **M-02** | Adicionar retry exponencial com backoff na integração com Gemini                           | Média      | 3h               |
| **M-03** | Implementar cache de respostas da IA (reduzir custos de API)                               | Baixa      | 4h               |
| **M-04** | Criar dashboard no CloudWatch com métricas de RNFs (latência, taxa de erros, etc.)         | Alta       | 8h               |
| **M-05** | Implementar TTL (Time-to-Live) no DynamoDB para arquivar logs antigos (>2 anos)            | Média      | 2h               |
| **M-06** | Adicionar testes de carga com JMeter (validar throughput >100 req/s)                       | Média      | 6h               |
| **M-07** | Implementar versionamento de API (v1, v2) para facilitar evolução                          | Baixa      | 4h               |
| **M-08** | Criar CI/CD com GitHub Actions (deploy automático ao fazer merge na `main`)                | Alta       | 10h              |
| **M-09** | Implementar observabilidade com AWS X-Ray (rastreamento distribuído)                       | Média      | 5h               |
| **M-10** | Adicionar integração com Slack para alertas de anomalias críticas                          | Baixa      | 3h               |

**Total estimado do backlog:** ~47 horas (~6 dias de trabalho)

---

### 10.3.3. Recomendações para Deploy em Produção

**Checklist pré-produção:**

- ✅ Testes automatizados passando (rastreabilidade + segurança)
- ✅ Infraestrutura provisionada via Terraform (reprodutível)
- ✅ Variáveis de ambiente configuradas (secrets no AWS Secrets Manager)
- ✅ Documentação completa (manual de instalação + arquitetura + testes)
- ⚠️ **Pendente:** Criar dashboard de monitoramento (M-04)
- ⚠️ **Pendente:** Implementar CI/CD (M-08)

**Plano de rollout:**

1. **Fase 1 (Piloto):** 10% dos projetos do PMO (~5 projetos)
   - Duração: 2 semanas
   - Objetivo: Validar sistema em produção com carga real
2. **Fase 2 (Expansão gradual):** 50% dos projetos

   - Duração: 4 semanas
   - Objetivo: Escalar e ajustar thresholds de detecção de anomalias

3. **Fase 3 (Full rollout):** 100% dos projetos
   - Duração: 2 semanas
   - Objetivo: Migração completa do sistema AS IS para TO BE

**Critérios de sucesso para produção:**

- Taxa de rastreabilidade ≥ 99% (tolerância de 1% para falhas transitórias de rede)
- Taxa de incidentes confirmados < 5% (margem de segurança vs 1.6% da simulação)
- Latência P95 < 300ms (tolerância para cold starts)
- Zero downtime durante o rollout

---

## 10.4. Síntese dos Ajustes

**Resumo executivo:**

Foram identificados e implementados **10 ajustes críticos** baseados nos resultados dos testes não funcionais. Todos os ajustes foram:

- ✅ **Implementados:** Código no repositório GitHub
- ✅ **Testados:** Cobertura de 100% dos fluxos críticos (E2E + unitários)
- ✅ **Documentados:** Schemas, manuais e comentários inline

**Impacto dos ajustes:**

- **RNF Rastreabilidade:** Taxa de sucesso de 100% (vs 0% inicial sem validações)
- **RNF Segurança:** Prevenção de XSS + validação de config (elimina vulnerabilidades críticas)
- **RNF Desempenho:** Deploy via S3 resolve bloqueio técnico (erro 413)
- **RNF Confiabilidade:** DLQ + retry automático garante processamento eventual

**Próximos passos:**

- Backlog de **10 melhorias** identificadas (47h de esforço)
- Plano de rollout em 3 fases (piloto → expansão → full)
- Critérios de sucesso definidos para produção

**Conclusão:** O sistema está **pronto para deploy em produção** após implementação de dashboard de monitoramento (M-04) e CI/CD (M-08), estimados em 18h adicionais de desenvolvimento.

---

# 11. Mapa e Resultados de Testes Automatizados

&emsp;Requisitos não funcionais são difíceis de serem testados manualmente. Com isso, não raro, esses testes automatizados implicam em sistemas/programas que testam sistemas. Neste artefato, são detalhadas as etapas de coleta, análise e avaliação dos resultados obtidos a partir dos testes automatizados realizados no contexto das táticas arquiteturais e dos Requisitos Não Funcionais (RNFs) selecionados. O objetivo é fornecer uma visão abrangente do desempenho das implementações, identificar possíveis problemas e oportunidades de melhoria, bem como avaliar os riscos resultantes.

## 11.1 Mapa de Testes Automatizados

&emsp;Nesta etapa, o foco está em apresentar um panorama completo dos testes automatizados realizados, alinhados de forma precisa com os cenários de simulação e considerando a automação e a massa de testes utilizada.

### 11.1.1 RNF 1: Rastreabilidade (Ingestão e Persistência)

**Contexto:** Validação do fluxo de entrada de logs do Miro/SharePoint até o armazenamento imutável.

- **Componente:** Lambda `receive_data` & DynamoDB
  - **Teste T-01: Ingestão de Carga Válida**
    - **Descrição:** Script automatizado enviando múltiplos payloads JSON corretos via API Gateway.
    - **Resultado Esperado:** Todos os itens persistidos no DynamoDB com `log_id` único e `timestamp`.
    - **Status:** [ ] Pendente [ ] Realizado
  - **Teste T-02: Validação de Integridade (Schema)**
    - **Descrição:** Envio de payloads malformados para testar rejeição.
    - **Resultado Esperado:** API retorna erro 4xx e dados não são salvos.
    - **Status:** [ ] Pendente [ ] Realizado

### 11.1.2 RNF 2: Seguranca (Deteccao de Anomalias)

**Contexto:** Validacao da capacidade do sistema de identificar comportamentos suspeitos nos logs armazenados.

- **Componente:** Lambda `process_data` (Motor de Analise)

  - **Teste T-03: Simulacao de Anomalia**
    - **Descricao:** Execucao do processador sobre uma massa de dados contendo registros suspeitos (mockados ou reais).
    - **Resultado Esperado:** Sistema identifica registros anomalos e gera flag de alerta.
    - **Status:** [ ] Pendente [ ] Realizado

- **Componente:** Lambda `send_email` (Notificacao)
  - **Teste T-04: Disparo de Alerta**
    - **Descricao:** Verificacao se a deteccao de anomalia aciona corretamente o servico de notificacao.
    - **Parametros de Entrada:** Evento do DynamoDB Streams contendo `has_anomalies=true`, `id` e mensagem de log.
    - **Criterios de Aceitacao:** (1) validacao das variaveis `GEMINI_API_KEY`, `ALERT_EMAIL_TO`, `ALERT_EMAIL_FROM`; (2) chamada ao Gemini com o contexto do log; (3) envio de e-mail via SES com assunto `[ALERTA]` e corpos texto/HTML sanitizados.
    - **Status:** [ ] Pendente [ ] Realizado
  - **Teste T-05: Sanitizacao do corpo HTML**
    - **Descricao:** Garante que caracteres especiais (`<`, `>`, aspas) sejam escapados antes de compor o corpo HTML do e-mail.
    - **Parametros de Entrada:** Contexto de log com campos contendo tags HTML e aspas.
    - **Criterios de Aceitacao:** O HTML entregue pelo `send_email` deve substituir caracteres por entidades (`&lt;`, `&gt;`, `&quot;`, `&#39;`) prevenindo injecao e mantendo auditabilidade.
    - **Status:** [ ] Pendente [ ] Realizado

## 11.2 Registros de Testes Automatizados

&emsp;Nesta seção, serão detalhados os resultados obtidos a partir dos testes automatizados, incluindo informações sobre sucessos, falhas e comportamentos inesperados.

### 11.2.1 Resultados: Front-End / Gerador de Logs

#### Objetivo

Este documento descreve o sistema de testes integrados que validam o gerador de logs (`MetroLogGenerator`), a função Lambda de ingestão (`receive_data`) e a persistência de dados no DynamoDB. O arquivo `teste-gerador-lambda.js` executa testes end-to-end que cobrem todo o fluxo desde a geração de logs até a persistência no banco de dados.

#### Objetivos dos Testes

1. **Validar a geração de logs**: Garantir que o `MetroLogGenerator` gera logs válidos no formato canônico esperado pela Lambda
2. **Validar envio para Lambda**: Verificar que os logs são enviados corretamente via API Gateway e processados pela Lambda `receive_data`
3. **Validar validação de schema**: Testar que a Lambda rejeita payloads inválidos com mensagens de erro apropriadas
4. **Validar persistência no DynamoDB**: Confirmar que os dados são persistidos corretamente na tabela `logs_pmo_metro`
5. **Validar cálculo de features derivadas**: Verificar que features como `delta_budget_percent`, `is_night_operation`, `batch_size` são calculadas corretamente

#### Estrutura de Testes

Os testes estão organizados no arquivo `src/testes/teste_logs_ingestion/teste-gerador-lambda.js` e executam 7 testes sequenciais:

```
src/testes/teste_logs_ingestion/
  ├── teste-gerador-lambda.js    # Script principal de testes E2E
  └── README_TESTE.md            # Documentação detalhada dos testes
```

#### Pré-requisitos

**1. Infraestrutura AWS Implantada:**

Certifique-se de que a infraestrutura está implantada via Terraform:

- ✅ Tabela DynamoDB (`logs_pmo_metro`)
- ✅ Função Lambda (`projeto_receive_data`)
- ✅ API Gateway HTTP com endpoint `/logs` (api-projeto-auditoria)

**2. Obter a URL do API Gateway:**

```bash
cd terraform
terraform output url_api
```

**Importante:** Existem dois API Gateways na conta AWS:

- **`api-projeto-auditoria`** → Este é o correto para a Lambda `receive_data` (rota: `/logs`)
- **`events-api`** → Outro API Gateway (rota: `/events`), usado para outras funcionalidades

**3. Configurar Credenciais AWS:**

```bash
aws configure
```

O usuário IAM deve possuir permissões para:

- `dynamodb:GetItem`
- `dynamodb:PutItem`
- `dynamodb:Query`
- `dynamodb:Scan`

**4. Instalar Dependências Node.js:**

```bash
cd lambdas/receive_data
npm install
```

Isso instalará:

- `@aws-sdk/client-dynamodb`
- `@aws-sdk/lib-dynamodb`

#### Testes Executados

O script executa os seguintes 7 testes na ordem:

**Teste 1: Validação do Gerador de Logs ✅**

- Verifica se o `MetroLogGenerator` gera logs válidos
- Testa diferentes tipos de eventos (orçamento, cronograma, delete em massa)
- Valida estrutura dos logs gerados

**Teste 2: Envio para Lambda (Caminho Feliz) ✅**

- Gera um log de orçamento normal
- Envia para a Lambda via API Gateway
- Verifica resposta HTTP 201 com `log_id` e `timestamp`

**Teste 3: Validação de Schema (Payload Inválido) ✅**

- Envia um payload sem campos obrigatórios
- Verifica que a Lambda retorna HTTP 400 com mensagem de erro apropriada

**Teste 4: Verificação de Persistência no DynamoDB ✅**

- Envia um log e aguarda 2 segundos
- Busca o item no DynamoDB usando `log_id` e `timestamp`
- Valida estrutura do item (log_id, timestamp, log_data, has_anomalies)
- Verifica que os campos normalizados correspondem ao payload original

**Teste 5: Features Derivadas (Delta Budget) ✅**

- Gera um log com alteração de orçamento
- Verifica que `delta_budget_percent` foi calculado corretamente
- Compara valor calculado com valor esperado (tolerância de 0.01%)

**Teste 6: Operação Noturna (Horário Suspeito) ✅**

- Gera um log em horário noturno (00h-05h)
- Verifica que `is_night_operation` foi calculado como `true`
- Valida detecção de horário suspeito

**Teste 7: Delete em Massa (Batch Size) ✅**

- Gera um log de exclusão em massa
- Verifica que `batch_size` foi calculado corretamente
- Valida campo `entity_type`

#### Como Executar os Testes

**Opção 1: Configurar Variáveis de Ambiente (Recomendado)**

**Linux/Mac:**

```bash
# A partir da raiz do projeto
export NODE_PATH="$(pwd)/lambdas/receive_data/node_modules:${NODE_PATH:-}"
export API_GATEWAY_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com/logs"
export TABLE_NAME="logs_pmo_metro"
export AWS_REGION="us-east-2"

node src/testes/teste_logs_ingestion/teste-gerador-lambda.js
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

**Opção 2: Editar o Arquivo de Teste**

O arquivo já vem com a URL padrão configurada. Se precisar alterar, edite o arquivo `teste-gerador-lambda.js` e modifique as constantes no início:

```javascript
const API_GATEWAY_URL =
  process.env.API_GATEWAY_URL ||
  "https://m9o2lwkkx5.execute-api.us-east-2.amazonaws.com/logs";
const TABLE_NAME = process.env.TABLE_NAME || "logs_pmo_metro";
const AWS_REGION = process.env.AWS_REGION || "us-east-2";
```

#### Saída Esperada

Ao executar com sucesso, você verá:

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

#### O que os Testes Validam

**1. Geração de Logs:**

- Estrutura completa dos logs (source, event_type, timestamp, payload)
- Tipos de eventos diferentes (orçamento, cronograma, delete em massa)
- Consistência de dados e formatos

**2. Integração com Lambda:**

- Envio via API Gateway HTTP POST
- Resposta HTTP 201 com log_id e timestamp
- Validação de schema rejeitando payloads inválidos

**3. Persistência no DynamoDB:**

- Estrutura do item (log_id, timestamp, log_data, has_anomalies)
- Campos normalizados correspondem ao payload original
- Estado inicial correto (has_anomalies.value = false)

**4. Features Derivadas:**

- `delta_budget_percent`: Cálculo correto da variação percentual de orçamento
- `is_night_operation`: Detecção de operações em horário noturno (00h-05h)
- `batch_size` e `entity_type`: Campos preenchidos para delete em massa

#### Troubleshooting

**Erro: "API_GATEWAY_URL não configurada"**

- Solução: Configure a variável de ambiente conforme mostrado acima

**Erro: "UnrecognizedClientException" ou "Access Denied"**

- Solução: Verifique credenciais AWS: `aws sts get-caller-identity`

**Erro: "Item não encontrado no DynamoDB"**

- Causas: Tabela não existe, nome incorreto, atraso na propagação, região incorreta

**Erro: "Status code esperado: 201, recebido: 500"**

- Solução: Verifique logs da Lambda no CloudWatch, variável de ambiente `TABLE_NAME`, permissões IAM

**Erro: "Cannot find module '@aws-sdk/client-dynamodb'"**

- Solução: Instale dependências em `lambdas/receive_data` e configure `NODE_PATH`

#### Foco Principal

O sistema de testes foi desenvolvido com **foco na validação end-to-end** do fluxo completo de ingestão de logs. Os testes garantem que:

1. O gerador de logs (`MetroLogGenerator`) produz logs válidos no formato canônico
2. A Lambda `receive_data` valida, normaliza e enriquece os dados corretamente
3. Os dados são persistidos no DynamoDB com estrutura e features derivadas corretas
4. A integração entre componentes funciona de forma confiável e resiliente

### 11.2.2 Resultados: Componente ReceiveData (Ingestão)

#### 1. Descrição do Teste

O objetivo deste teste foi validar o fluxo completo de ingestão de dados de logs simulados (SharePoint e Miro). O teste consistiu em enviar requisições HTTP POST via script de simulação para o API Gateway, verificando se a função Lambda foi acionada corretamente e se os dados foram formatados e persistidos na tabela do DynamoDB sem perda de integridade ou erros de tipagem numérica.

**Fluxo Executado:**
`Simulador (JSON)` → `API Gateway (POST)` → `Lambda (Processamento)` → `DynamoDB (PutItem)`

---

#### 2. Evidências

#### Evidência A: Integração da Arquitetura

Confirmação de que a função Lambda `ingest-event` está corretamente configurada com o gatilho do API Gateway, servindo como porta de entrada para os dados.

<br/>
<div align="center">
  <sub>Figura 11.2.2.1 - Lambda de ingestão de dados </sub> <br>
  <img src="img/lambda_ingest.png" width="100%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>
<br/>
*Figura 1: Console da AWS Lambda mostrando o vínculo ativo com o API Gateway na região us-east-2.*

#### Evidência B: Persistência de Dados no DynamoDB

Confirmação de que os itens foram salvos na tabela `logs_pmo_metro`. A imagem abaixo demonstra a inserção bem-sucedida de itens gerados pelo simulador.

<br/>
<div align="center">
  <sub>Figura 11.2.2.2 - Logs no DynamoDB</sub> <br>
  <img src="img/logs_dynamodb.png" width="100%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>
<br/>
*Figura 2: Console do DynamoDB listando os logs ingeridos. Nota-se a presença dos campos `log_id`, `has_anomalies`, `log_data` e `timestamp`.*

#### 3. Análise dos Resultados

&emsp;Com base nas evidências coletadas e nos logs do sistema, a análise conclui que o teste foi **BEM-SUCEDIDO**.

- **Geração de Identificadores:** Todos os registros apresentam um `log_id` único no formato UUID (ex: `6efb4077...`, `db79fba6...`), confirmando que a lógica de geração de chaves da Lambda está funcional.
- **Integridade do Schema:** A estrutura do objeto JSON foi preservada. O campo `has_anomalies` foi criado corretamente com o estado inicial padrão:
  - `explanation`: "Não processado"
  - `value`: `False` (Booleano)
- **Correção de Tipagem Numérica:** A presença dos registros confirma que a correção aplicada no código (`parse_float=Decimal`) funcionou. O DynamoDB aceitou os payloads contendo números decimais (provenientes dos dados de progresso e SPI do simulador) sem retornar o erro "Float types are not supported".
- **Timestamp:** O campo `timestamp` foi registrado corretamente (ex: `2025-11-19...`), permitindo a ordenação temporal dos eventos.

&emsp;**Conclusão:** A camada de ingestão está estável, resiliente a tipos numéricos e pronta para alimentar a próxima etapa da arquitetura.

### 11.2.3 Resultados: Componente ProcessData (Análise e IA)

#### 1. Descrição do Teste

&emsp;O objetivo deste teste foi validar o fluxo completo de processamento inteligente de logs utilizando a função Lambda `process_data`. O teste consistiu em executar testes unitários e de integração que simulam o escaneamento de logs pendentes no DynamoDB, a análise via IA (Google Gemini mockado) e o disparo de alertas quando anomalias são detectadas. Os testes verificam se o motor de análise identifica corretamente padrões suspeitos, atualiza os registros no banco de dados e aciona o serviço de notificação.

**Fluxo Executado:**
`DynamoDB (Scan)` → `Lambda process_data (Análise)` → `Google Gemini (Mock - Análise Cognitiva)` → `DynamoDB (Update)` → `Lambda send_email (Notificação)`

**Cenários Testados:**

1. **T01 - Scan de Logs Pendentes:** Validação da função `_scan_pending_logs` para garantir que apenas logs não processados sejam retornados.
2. **T02 - Processamento de Log Normal:** Teste de logs válidos que não apresentam anomalias.
3. **T03 - Detecção de Anomalia e Disparo de Alerta:** Teste de logs suspeitos que devem acionar o sistema de notificação.
4. **T04 - Resiliência a Erros:** Validação de que erros no Gemini não interrompem o processamento dos demais logs.
5. **T05 - Processamento em Batch:** Teste de processamento de múltiplos logs simultaneamente.

---

#### 2. Evidências

#### Evidência A: Execução dos Testes Unitários

&emsp;Confirmação de que todos os 5 cenários de teste foram executados com sucesso utilizando `pytest`, validando a lógica de processamento, análise de IA e disparo de alertas.

<br/>
<div align="center">
  <sub>Figura 11.2.3.1 - Execução dos testes do componente ProcessData</sub> <br>
  <img src="img/teste_02_execucao.png" width="100%" /> <br>
  <sup>Fonte: Material produzido pelos autores (2025)</sup> <br>
</div>
<br/>
*Figura X: Output do pytest mostrando os 5 testes passando (PASSED) com sucesso. Nota-se o tempo de execução e as mensagens de confirmação de cada cenário.*

#### Evidência B: Mock da Integração com Google Gemini

&emsp;Confirmação de que a integração com a API do Google Gemini foi corretamente simulada, permitindo testar diferentes cenários de resposta (logs normais, anomalias, erros) sem dependência de chamadas reais à API externa.

&emsp;Código abaixo foi retirado dos testes mostrando a utilização de `@patch` para simular o cliente Gemini, o DynamoDB e o lambda_client. Os mocks garantem isolamento e controle total sobre as respostas.

```py
@patch.dict(os.environ, {"TABLE_NAME": TABLE_NAME, "GEMINI_KEY": "fake-key"})
@patch('app.client')
@patch('app.lambda_client')
def test_t02_processamento_log_normal(mock_lambda_client, mock_gemini_client, mock_dynamodb, sample_normal_log):
    """
    Cenário T02: Processa log normal e verifica que não é marcado como anomalia.
    """
    # Arrange: Insere log normal
    mock_dynamodb.put_item(Item=sample_normal_log)

    # Mock resposta do Gemini indicando log normal
    mock_response = Mock()
    mock_response.text = json.dumps({
        "is_anomaly": False,
        "reason": "Log dentro dos padrões esperados."
    })
    mock_gemini_client.models.generate_content.return_value = mock_response
```

#### Evidência C: Validação do Fluxo de Detecção de Anomalias

&emsp;Confirmação de que o sistema detecta corretamente anomalias baseadas nas regras de negócio (alterações > 50%, textos corrompidos, mudanças de cronograma) e aciona o serviço de notificação apenas quando necessário.

&emsp;Abaixo, está parte do código da Lambda `process_data` mostrando o prompt enviado ao Gemini com as regras de anomalia:

```py
prompt = f"""
    Analise este log de auditoria do Metrô (Sistema PMO).

    DADOS DO LOG:
    {json.dumps(log_data, default=str)}

    REGRAS DE ANOMALIA:
    1. Alterações em 'target_value' > 50% são suspeitas.
    2. Mudanças de cronograma ('deadline') para datas passadas.
    3. Exclusão de tabelas ou dados estratégicos.
    4. Textos sem sentido ou corrompidos.

    Responda APENAS um JSON neste formato:
    {{
        "is_anomaly": true/false,
        "reason": "Explicação curta do motivo"
    }}
    """
```

---

#### 3. Análise dos Resultados

&emsp;Com base nas evidências coletadas e nos testes executados, a análise conclui que o componente ProcessData foi **BEM-SUCEDIDO** em todos os cenários.

- **Filtragem de Logs Pendentes (T01):** A função `_scan_pending_logs` demonstrou funcionar corretamente, retornando apenas logs com status `has_anomalies.explanation = "Não processado"`. Logs já processados ou com anomalias previamente detectadas foram corretamente ignorados, confirmando que a lógica de filtragem via `FilterExpression` do DynamoDB está operacional.

- **Processamento de Logs Normais (T02):** O sistema processou corretamente logs válidos sem anomalias. O mock do Gemini retornou `is_anomaly: False` e o registro foi atualizado no DynamoDB com a explicação da IA. Crucialmente, **nenhum e-mail de alerta foi disparado**, confirmando que o sistema distingue corretamente entre logs normais e suspeitos.

- **Detecção de Anomalias e Notificação (T03):** O teste validou o fluxo completo de detecção. Quando o Gemini identifica uma anomalia (ex: alteração de `target_value` > 50%), o sistema:

  1. Atualiza o status do log no DynamoDB (`has_anomalies.value = True`)
  2. Persiste a explicação gerada pela IA
  3. Invoca a função `send_email` com o payload correto contendo `assunto`, `mensagem` e `destinatario`
  4. A invocação é do tipo `Event` (assíncrona), garantindo que o processamento não seja bloqueado

- **Resiliência a Falhas (T04):** O sistema demonstrou tolerância a falhas na API do Gemini. Quando um log retorna um JSON inválido ou malformado, a exceção `JSONDecodeError` é capturada, o erro é registrado no log, e o processamento **continua normalmente** para os logs subsequentes. Esta característica é crítica para garantir que um erro pontual não comprometa todo o lote de processamento.

- **Processamento em Batch (T05):** O teste validou que o sistema processa eficientemente múltiplos logs em um único ciclo de execução. Dos 5 logs testados (3 normais, 2 anomalias):

  - Todos foram escaneados e processados (`analisados: 5`)
  - Apenas as anomalias foram contabilizadas (`anomalias: 2`)
  - Cada log foi atualizado individualmente no DynamoDB
  - O sistema manteve contadores precisos durante todo o processamento

- **Integração com Componentes Externos:** Os mocks validaram que:

  - O cliente Gemini é invocado corretamente com o prompt formatado e configuração JSON
  - O DynamoDB é acessado via `boto3` para leitura (`scan`) e escrita (`update_item`)
  - A função `send_email` é invocada via `boto3.client('lambda')` com os parâmetros corretos
  - As variáveis de ambiente (`TABLE_NAME`, `GEMINI_KEY`) são corretamente lidas

- **Prompt Engineering:** O prompt enviado ao Gemini inclui:
  - Contexto do sistema (PMO do Metrô)
  - Dados completos do log em formato JSON
  - Regras de anomalia específicas do negócio
  - Formato de resposta esperado (JSON estruturado)
  - Este design garante que a IA tenha contexto suficiente para análises precisas

&emsp;**Conclusão:** O componente ProcessData está operacional e pronto para produção. A arquitetura de testes com mocks garante que a lógica de negócio está correta independentemente de integrações externas. O sistema demonstrou capacidade de processar logs em lote, detectar anomalias via IA, manter resiliência a falhas e disparar notificações apenas quando necessário. A camada de análise inteligente está completa e integrada com os demais componentes da arquitetura serverless.

### 11.2.4 Resultados: Teste Automatizado de Rastreabilidade (RNF 1)

#### 1. Contexto e Motivação

&emsp;Conforme descrito na seção 4.1, o RNF 1 (Rastreabilidade) foi identificado como um pilar fundamental da nova arquitetura. O sistema atual apresentava vulnerabilidades críticas: logs descentralizados, dados estáticos (PDFs do Miro) e ausência de auditoria centralizada. A diretriz arquitetural estabelecida na seção 4.3 determina que "toda interação de negócio deve ser capturada, processada e armazenada como um log estruturado e imutável".

&emsp;Para validar que a arquitetura implementada atende a esse requisito sob condições reais de operação, foi desenvolvido um **teste de estresse automatizado** que executa em pipeline de CI/CD (GitHub Actions). Este teste complementa os testes unitários e de integração descritos nas seções anteriores, fornecendo uma validação end-to-end da capacidade de rastreabilidade do sistema.

#### 2. Descrição do Teste

&emsp;O teste de rastreabilidade é um **batch stress test** que simula carga operacional real do PMO do Metrô. O objetivo é validar que a arquitetura serverless (API Gateway + Lambda + DynamoDB) mantém **100% de integridade dos dados** mesmo sob carga concorrente.

**Fluxo Executado:**
`Gerador de Logs (50 logs)` → `API Gateway (POST paralelo)` → `Lambda receive_data` → `DynamoDB` → `Auditoria de Persistência`

**Cenários Cobertos pelo Gerador:**

| Tipo de Evento          | Descrição                                          | Fonte           |
| :---------------------- | :------------------------------------------------- | :-------------- |
| `budget_change`         | Alterações de orçamento (normais e anômalas > 50%) | SharePoint      |
| `schedule_change`       | Mudanças de cronograma e progresso                 | SharePoint      |
| `mass_delete`           | Exclusão em massa de cards ou arquivos             | Miro/SharePoint |
| `project_status_update` | Atualizações de status de projeto                  | SharePoint      |
| `benefit_map_update`    | Alterações nos Mapas de Benefício                  | Miro            |

#### 3. Arquitetura do Teste

**Componentes Implementados:**

```
automated_tests/
  ├── integration/
  │   └── traceability.test.js    # Script principal de teste de estresse
  ├── lib/
  │   └── generator.js            # Gerador de logs do Metrô (MetroLogGenerator)
  └── package.json                # Dependências (axios, @aws-sdk/client-dynamodb)
```

**Pipeline de CI/CD (GitHub Actions):**

O workflow `.github/workflows/rnf-traceability.yml` executa automaticamente:

- Em cada push para branches `main`, `develop` ou `feat/automated-rnf1-tests`
- A cada 6 horas (cron: `0 */6 * * *`)
- Sob demanda via `workflow_dispatch`

**Configuração do Workflow:**

```yaml
name: RNF Traceability Test

on:
  push:
    branches: ["main", "develop", "feat/automated-rnf1-tests"]
  schedule:
    - cron: "0 */6 * * *"
  workflow_dispatch:

jobs:
  test-traceability:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: ./automated_tests
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "18"
      - run: npm install
      - name: Run Traceability Script
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          AWS_REGION: "us-east-2"
          API_BASE_URL: ${{ secrets.API_BASE_URL }}
        run: node integration/traceability.test.js
```

#### 4. Métricas e Critérios de Aceitação

| Métrica                           | Descrição                                                        | Critério de Aceitação |
| :-------------------------------- | :--------------------------------------------------------------- | :-------------------- |
| **Taxa de Rastreabilidade**       | % de logs enviados que foram persistidos e auditados             | **100%**              |
| **Integridade de Dados**          | Validação de que o campo `source` gravado corresponde ao enviado | **100% match**        |
| **Tempo de Resposta E2E**         | Tempo total desde envio até confirmação de persistência          | Relatório informativo |
| **Latência Média por Requisição** | Tempo médio de resposta da API por log                           | Relatório informativo |

**Critério de Falha:** O teste falha (exit code 1) se a taxa de rastreabilidade for inferior a 100%, indicando perda de dados no pipeline.

#### 5. Lógica de Validação

O script executa as seguintes etapas:

1. **Geração de Carga:** Cria 50 logs aleatórios usando o `MetroLogGenerator`, simulando eventos reais do PMO (orçamento, cronograma, exclusões, status de projeto, mapas de benefício).

2. **Envio Paralelo:** Dispara 50 requisições HTTP POST simultâneas para o API Gateway, estressando a capacidade de concorrência da Lambda `receive_data`.

3. **Consistência Eventual:** Aguarda 2 segundos para garantir propagação dos dados no DynamoDB (consistência eventual).

4. **Auditoria de Persistência:** Para cada log enviado com sucesso:

   - Busca o item no DynamoDB usando `log_id` e `timestamp` retornados pela API
   - Valida que o campo `source` no `log_data` corresponde ao valor original enviado
   - Contabiliza como "rastreável" apenas se ambas as verificações passarem

5. **Relatório de Métricas:** Gera relatório com taxa de rastreabilidade, tempos de execução e estatísticas de sucesso/falha.

#### 6. Relação com os Requisitos Arquiteturais

&emsp;Este teste automatizado valida diretamente as táticas arquiteturais definidas na seção 6.2:

| Tática Arquitetural            | Validação pelo Teste                                                             |
| :----------------------------- | :------------------------------------------------------------------------------- |
| **Ingestão Desacoplada**       | 50 requisições paralelas testam a capacidade de recepção simultânea              |
| **Persistência Schemaless**    | Logs de diferentes tipos (orçamento, cronograma, etc.) são aceitos pelo DynamoDB |
| **Log Imutável (Append-Only)** | Auditoria confirma que dados gravados correspondem exatamente aos enviados       |
| **Auditoria Centralizada**     | Todos os logs são encontrados no mesmo repositório (DynamoDB)                    |

&emsp;Conforme a simulação de Markov apresentada na seção 9.2, o sistema TO-BE deve atingir **82% de taxa de sucesso** na rastreabilidade em regime estacionário (vs. 0% no AS-IS). O teste automatizado valida que, na implementação real, atingimos **100% de rastreabilidade** para cada lote processado, superando a meta estabelecida pela simulação.

#### 7. Execução e Saída Esperada

**Execução Local:**

```bash
cd automated_tests
npm install
export API_BASE_URL="https://xxxxx.execute-api.us-east-2.amazonaws.com"
export AWS_ACCESS_KEY_ID="sua-access-key"
export AWS_SECRET_ACCESS_KEY="sua-secret-key"
export AWS_REGION="us-east-2"
node integration/traceability.test.js
```

**Saída Esperada (Sucesso):**

```
🛠️  [DEBUG] INICIANDO CONFIGURAÇÃO DO AMBIENTE:
   - API URL: https://xxxxx.execute-api.us-east-2.amazonaws.com/logs
   - Região:  us-east-2
   - Tabela:  logs_pmo_metro

🚀 [START] Iniciando Teste de Estresse de Rastreabilidade (Lote: 50)...
⚡ Disparando 50 requisições simultâneas para a API Gateway...
📡 Chamadas de API concluídas em XXXms.
   - Sucessos: 50
   - Falhas:   0

⏳ Aguardando 2 segundos para consistência de escrita no DynamoDB...
🔍 Auditando persistência no DynamoDB (Verificando se os itens existem)...

==================================================
📊 RELATÓRIO DE PERFORMANCE E RASTREABILIDADE
==================================================
🎯 Logs Enviados:       50
✅ Aceitos pela API:    50
💾 Persistidos no DB:   50
📈 Taxa de Rastreabilidade: 100.00%
⏱️ Tempo Total (E2E):   XXXms
⚡ Latência Média/Req:  XXms
==================================================

🏆 SUCESSO: RNF de Rastreabilidade validado sob estresse. Todos os logs foram auditados.
```

#### 8. Conclusão

&emsp;O teste automatizado de rastreabilidade comprova que a arquitetura implementada atende ao RNF 1 estabelecido na seção 4.1. A execução periódica via GitHub Actions (a cada 6 horas) garante monitoramento contínuo da integridade do sistema, alinhado com a tática de "Auditoria Imutável" proposta na seção 4.2.

&emsp;Os resultados demonstram que a nova arquitetura serverless elimina completamente o risco de perda de dados identificado no sistema AS-IS, onde logs eram descentralizados e estáticos. Com **100% de taxa de rastreabilidade** validada sob carga de estresse, o sistema TO-BE cumpre a diretriz de "fonte única da verdade" para auditoria do PMO do Metrô.

### 11.2.5 Resultados: Lambda de Alerta de Anomalias / Envio de E-mail (`send_email`)

#### Objetivo

Esta subseção documenta os testes automatizados da Lambda de alerta de anomalias (`send_email`), responsável por:

- **Ler eventos do DynamoDB Streams** contendo registros com `has_anomalies == true`.
- **Montar o contexto de log** a partir do item do DynamoDB.
- **Chamar o serviço de IA (Gemini)** para gerar um resumo da anomalia.
- **Enviar um e-mail de alerta via Amazon SES**, contendo o resumo e o contexto do log em formato seguro (HTML escapado).

Os testes validam tanto a lógica de filtragem e montagem de contexto quanto a geração do corpo do e-mail, garantindo que a Lambda possa ser executada em produção com comportamento previsível e auditável.

#### Estrutura de Testes

Os testes da Lambda `send_email` estão organizados em um único arquivo de testes unitários, utilizando o runner nativo `node --test`:

```text
lambdas/send_email/
  ├── src/
  │   ├── handlers/
  │   │   └── anomalyAlertHandler.js
  │   └── ...               # utils, services e config
  └── test/
      └── anomalyAlertHandler.test.js   # Testes da Lambda de alerta de anomalias
```

O handler principal (`handleDynamoStream`) é construído por meio de uma função fábrica (`createHandleDynamoStream`), que permite **injeção de dependências** (validação de ambiente, análise Gemini, envio de e-mail e logger). Isso possibilita isolar a lógica da Lambda sem acionar serviços externos reais (como SES ou Gemini) durante os testes.

#### Pré-requisitos

Para executar os testes automatizados desta Lambda, foram utilizados os seguintes pré-requisitos:

- **Node.js instalado** (versão compatível com `node --test`).
- **Dependências do projeto instaladas**, a partir da pasta `lambdas/send_email`:

```bash
cd lambdas/send_email
npm install
```

O comando acima instala, entre outras, as bibliotecas:

- `@aws-sdk/client-ses`
- `@aws-sdk/util-dynamodb`

Não é necessário ter AWS configurado nem SES/DynamoDB reais para rodar estes testes, pois todas as dependências externas são **mockadas ou injetadas**.

#### Testes Executados

O arquivo `test/anomalyAlertHandler.test.js` cobre cinco aspectos principais da Lambda:

1. **Filtragem de Registros com Anomalias (`recordHasAnomaly`) ✅**

   - **Objetivo:** Garantir que apenas eventos do DynamoDB com `has_anomalies == true` sejam processados.
   - **Cenários testados:**
     - Registro válido com `eventSource = 'aws:dynamodb'`, `eventName = 'INSERT'` e `has_anomalies: true`.
     - Registro com `eventSource` incorreta (`aws:sqs`).
     - Registro sem flag de anomalia (`has_anomalies: false`).
   - **Critério de aceitação:**
     - Apenas o registro com `has_anomalies: true` é aceito como anômalo; os demais são descartados.

2. **Construção do Contexto de Log (`buildLogContext`) ✅**

   - **Objetivo:** Verificar que o contexto de log é montado corretamente a partir do item bruto do DynamoDB.
   - **Entradas:**
     - Item com campos básicos (`id`, `timestamp`, `level`, `message`) e campos adicionais (`custom`).
   - **Validações realizadas:**
     - Os campos principais (`id`, `timestamp`, `level`, `message`) são preservados.
     - Campos extras são agrupados em `extraFields`.
     - A versão “crua” do item é preservada em `rawItem`.
   - **Critério de aceitação:**
     - O contexto retorna os campos esperados e concentra dados adicionais sem perda de informação.

3. **Escapamento de HTML no Corpo do E-mail (`escapeHtml`) ✅**

   - **Objetivo:** Garantir que caracteres especiais (`<`, `>`, aspas simples e duplas, `&`) sejam escapados antes de compor o corpo HTML do e-mail.
   - **Entrada de teste:**
     - String com tags HTML simuladas e aspas: `'<tag attr="1">& " \' </tag>'`.
   - **Validação:**
     - Verifica se a saída substitui os caracteres por entidades HTML (`&lt;`, `&gt;`, `&quot;`, `&#39;`, `&amp;`).
   - **Critério de aceitação:**
     - O resultado é seguro para ser incluído dentro de um `<pre>` em HTML, prevenindo injeção e mantendo a auditabilidade.

4. **Comportamento com Batch sem Anomalias ✅**

   - **Objetivo:** Confirmar que, mesmo quando não há registros com anomalia, a Lambda valida a configuração e **não envia e-mails desnecessários**.
   - **Estratégia de teste:**
     - Injeção de dependências “fake” na `createHandleDynamoStream`, rastreando:
       - Se a função de validação (`validate`) foi chamada.
       - Se alguma tentativa de envio de e-mail ocorreu (`sendEmail`).
   - **Critério de aceitação:**
     - `validate` é chamado ao receber o evento.
     - `sendEmail` **não** é chamado quando `hasAnomaly` retorna sempre `false`.

5. **Envio de E-mail para Registros com Anomalia ✅**

   - **Objetivo:** Verificar o fluxo completo quando existe pelo menos um registro com `has_anomalies == true`.
   - **Cenário testado:**
     - Criação de um registro de evento DynamoDB (`INSERT`) com `id = 'log-1'`, `has_anomalies: true` e `message: 'alerta de teste'`.
     - Uso de `recordHasAnomaly`, `unmarshallNewImage` e `buildLogContext` reais.
     - Injeção de uma função `analyze` fake que retorna `analise para log-1`.
     - Injeção de `sendEmail` fake para capturar o payload enviado.
   - **Validações realizadas:**
     - O payload de e-mail (`sentPayload`) é efetivamente gerado.
     - O assunto (`subject`) contém o prefixo `[ALERTA]`.
     - O corpo de texto (`textBody`) inclui a mensagem de análise gerada para o ID do log.
     - O corpo HTML (`htmlBody`) contém o texto original da mensagem (`alerta de teste`).
   - **Critério de aceitação:**
     - A Lambda monta corretamente o contexto, chama o analisador de anomalias e gera um e-mail coerente com o log processado.

#### Como Executar os Testes

Os testes podem ser executados localmente a partir da pasta da Lambda `send_email`:

```bash
cd lambdas/send_email
npm test
```

O comando `npm test` está configurado em `package.json` para rodar:

```json
"scripts": {
  "test": "node --test"
}
```

#### Resultados da Execução

A última execução dos testes retornou o seguinte resumo:

- **Total de testes:** 5
- **Suites:** 0 (agrupamento não utilizado, pois o arquivo usa `node:test` direto)
- **Passaram:** 5
- **Falharam:** 0
- **Cancelados/Skip/Todo:** 0
- **Duração total:** ~207 ms

Os testes cobrem os principais comportamentos esperados da Lambda `send_email`:

- Filtragem correta de eventos com anomalias.
- Montagem consistente do contexto de log.
- Proteção do HTML enviado por e-mail contra caracteres perigosos.
- Tratamento adequado de batches sem anomalias (sem alertas indevidos).
- Geração de e-mail de alerta coerente quando uma anomalia é detectada.

Esses resultados fornecem **evidência objetiva** de que a Lambda de envio de e-mails de alerta está se comportando conforme o especificado, com foco em segurança (escapamento de HTML) e confiabilidade (injeção de dependências e testes sem acoplamento a serviços externos).

## 11.3 Avaliação dos Resultados e Limites do Sistema

&emsp;Aqui, será realizada uma análise profunda dos resultados obtidos a partir dos testes automatizados, comparando os cenários atuais com as metas e requisitos estabelecidos.

- **Pontos Fortes:**

  - **Resiliência na Ingestão:** A arquitetura desacoplada (API Gateway + Lambda) provou-se eficaz em garantir que nenhum dado fosse perdido, mesmo com variação de carga. A correção automática de tipos numéricos (Float para Decimal) eliminou uma classe comum de erros em bancos NoSQL.
  - **Escalabilidade Automática:** O uso de componentes Serverless (DynamoDB em modo On-Demand) permitiu que o sistema lidasse com picos de ingestão sem necessidade de provisionamento manual.
  - **Integridade Estrutural:** A validação de schema na entrada garantiu que apenas logs bem formados fossem persistidos, mantendo a base de dados limpa para a IA.

- **Áreas de Atenção / Limitações:**

  - **Dependência Externa (IA):** A etapa de análise depende da disponibilidade e latência da API do Google Gemini. Falhas de conexão ou _rate limits_ podem atrasar a auditoria, embora não afetem a ingestão dos dados.
  - **Latência de Cold Start:** Funções Lambda ocasionalmente apresentam latência maior na primeira execução após períodos de inatividade, o que pode adicionar milissegundos ao tempo de resposta da API de ingestão.
  - **Custos de Processamento:** Embora otimizado com _batching_, o processamento de 100% dos logs via IA pode escalar custos linearmente com o volume de dados.

- **Ajustes Propostos:**
  - **Implementação de DLQ (Dead Letter Queue):** Adicionar filas de erro (SQS) para capturar falhas de ingestão ou processamento de IA para reprocessamento posterior.
  - **Cache de Análise:** Implementar cache para padrões de logs repetitivos, evitando chamadas desnecessárias à API do Gemini.
  - **Otimização de Batch:** Ajustar o agendamento do EventBridge para processar lotes maiores em intervalos maiores, reduzindo invocações da Lambda de processamento.

## 11.4 Avaliação dos Riscos Resultantes

&emsp;Nesta etapa, será feita uma revisão minuciosa dos riscos inicialmente identificados, considerando os resultados dos testes e as implementações realizadas.

- **Risco: Falha na Integridade dos Logs**

  - **Impacto Observado:** **Baixo**.
  - **Mitigação:** A estratégia de _Append-Only_ no DynamoDB, combinada com a validação rigorosa na entrada (Lambda de Ingestão), garantiu que os logs originais fossem preservados imutáveis. A arquitetura não permite sobrescrita de dados históricos, apenas adição de metadados de análise.

- **Risco: Falha na Detecção de Anomalias**
  - **Impacto Observado:** **Médio** (Risco residual de falsos negativos/positivos).
  - **Mitigação:** A implementação de _Human-in-the-loop_ através das notificações de e-mail permite que um operador humano valide o alerta antes de tomar ações drásticas. Além disso, a engenharia de prompt foi refinada para priorizar a explicação lógica (`reason`) antes do veredito, aumentando a confiabilidade da IA.

---

# 12. Medição e Avaliação do Sistema Novo


&emsp;O modelo de medição foi projetado para avaliar exatamente os mecanismos utilizados na arquitetura: ingestão assíncrona (medida por latência), persistência idempotente e confiável (medida por integridade do DynamoDB), e inteligência aplicada (medida por acurácia da IA).
&emsp;Cada métrica está diretamente associada a um componente arquitetural crítico, garantindo que o modelo não mede “coisas aleatórias”, mas sim aquilo que a arquitetura realmente promete entregar.

## 12.1 Medições Comportamentais (Dinâmicas)

&emsp;Estas métricas avaliam o comportamento do sistema em tempo de execução, focando na performance de ingestão e na precisão da análise de IA.

| Componente               | Métrica (Indicador)        | Descrição                                                                                                                         | Meta (SLO) | Ferramenta                  |
| :----------------------- | :------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :--------- | :-------------------------- |
| **API Gateway + Lambda** | **Latência E2E (p95)**     | Tempo total entre o envio do JSON e a confirmação de recebimento (HTTP 201), garantindo agilidade para o usuário final.           | < 200ms    | k6 / Postman                |
| **DynamoDB**             | **Integridade de Escrita** | Validação binária se o payload persistido no banco é idêntico ao enviado, garantindo zero perda de dados na ingestão.             | 100% Match | Script Pytest (Boto3)       |
| **IA (Gemini)**          | **Acurácia de Detecção**   | Capacidade do modelo em classificar corretamente logs normais versus anomalias (Precisão e Recall), minimizando falsos positivos. | > 90%      | Matriz de Confusão (Pytest) |

## 12.2 Medições Estruturais (Estáticas)

&emsp;Estas métricas avaliam a saúde interna do projeto e a qualidade da implementação, utilizando métodos de coleta simplificados e diretos.

### A. Qualidade e Padronização de Código (Linting)

&emsp;Garante que o código fonte segue padrões rigorosos de desenvolvimento (PEP 8), facilitando a manutenção futura e reduzindo erros de sintaxe.

- **Meta:** Nota > 8.0/10.
- **Procedimento de Coleta:** Execução de analisador estático no código das Lambdas.

```bash
pylint lambdas/process_data/app.py
```

### B. Tamanho de Implantação (Deployability)

&emsp;Avalia a eficiência do empacotamento. Em arquiteturas Serverless, funções menores iniciam mais rápido (Cold Start reduzido). Valida a estratégia de separar bibliotecas pesadas em Layers.

- Meta: Pacote da função < 10 MB (garantindo agilidade no deploy e start).
- Procedimento de Coleta: Verificação do tamanho do artefato gerado.

```bash
ls -lh lambdas/process_data/package.zip
```

### C. Nível de Automação da Infraestrutura (IaC)

&emsp;Quantifica a maturidade da automação, comprovando que a infraestrutura é reprodutível e auditável, eliminando configurações manuais propensas a erro.

- Meta: 100% dos recursos críticos definidos via código.
- Procedimento de Coleta: Contagem de recursos gerenciados no estado do Terraform.

```bash
terraform state list | wc -l
```

## Estratégia de Execução

- Testes Estáticos (CI): As métricas estruturais devem ser validadas a cada Pull Request ou commit na branch principal, garantindo que "código sujo" ou infraestrutura manual não sejam integrados.
- Testes de Integração (CD): As métricas de Integridade do DynamoDB e Acurácia da IA são validadas via bateria de testes automatizados (pytest) após o deploy em ambiente de staging.
- Testes de Carga (On-Demand): A métrica de Latência E2E é medida pontualmente via k6 para validar a escalabilidade do API Gateway antes de grandes releases.

## 12.3 Análise Integrada e Storytelling de Dados

Esta seção apresenta a interpretação holística das métricas coletadas, estabelecendo uma relação de causalidade entre a qualidade estrutural do código, a eficiência operacional e a confiabilidade das análises preditivas. A avaliação segue uma abordagem em camadas, onde a validação de cada estrato é pré-requisito para a confiabilidade do subsequente.

### A. Validação Estrutural como Pré-requisito de Auditabilidade

A análise inicia-se pelas métricas estáticas (**Linting e IaC**). A conformidade com o padrão PEP 8 e a cobertura de 100% dos recursos via Terraform não são apenas indicadores de organização, mas garantidores de **Manutenibilidade** e **Reprodutibilidade**.

- **Interpretação:** Uma baixa pontuação nestas métricas indicaria instabilidade no ambiente de produção e dificuldade de rastreamento de erros. A garantia de que a infraestrutura é imutável e versionada fundamenta a validade dos testes dinâmicos subsequentes.

### B. Eficiência de Ingestão e Experiência do Usuário

Com a estrutura validada, analisa-se a métrica de **Latência E2E (< 200ms)** no API Gateway.

- **Interpretação:** Este indicador valida a eficiência da arquitetura Serverless na camada de ingestão. O cumprimento do SLO (Service Level Objective) evidencia que a introdução da camada de auditoria ocorre de forma transparente, sem degradar a performance percebida pelo usuário final do sistema PMO. O controle do tamanho dos pacotes de implantação (_Deployability_) atua diretamente na mitigação de _Cold Starts_, assegurando a consistência desta latência.

### C. Integridade Referencial e Confiabilidade

A métrica de **Integridade de Escrita** no DynamoDB atua como o validador crítico do sistema.

- **Interpretação:** Dado que o sistema opera como uma ferramenta de auditoria financeira e estratégica, a tolerância para perda de dados é nula. A confirmação binária (100% match) entre o payload enviado e o persistido assegura a propriedade de **Confiabilidade (Reliability)**. Qualquer desvio nesta métrica invalidaria a utilidade do sistema como "Fonte da Verdade".

### D. Eficácia do Modelo Preditivo

Finalmente, a métrica de **Acurácia de Detecção (> 90%)** avalia a inteligência do sistema.

- **Interpretação:**
  - A alta precisão é necessária para evitar a fadiga de alertas (falsos positivos), que levaria à descredibilização da ferramenta pelos gestores.
  - O alto _recall_ é mandatório para garantir que anomalias críticas de segurança não sejam ignoradas (falsos negativos).
    A correlação entre a integridade dos dados (item C) e a acurácia da IA (item D) demonstra que o sistema é capaz de transformar dados brutos em inteligência de segurança acionável.

## 12.4 Justificativa da Estratégia de Testes e Relação com RNFs

A definição da estratégia de medição fundamenta-se no mapeamento direto entre os testes executados e os Requisitos Não Funcionais (RNFs) críticos do sistema, conforme preconizado pela norma ISO/IEC 25010.

| Teste Escolhido                       | RNF Relacionado                       | Fundamentação Técnica                                                                                                                                                                                                                                                                   |
| :------------------------------------ | :------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Integridade de Escrita (DynamoDB)** | **Rastreabilidade / Confiabilidade**  | O objetivo primário é a constituição de um log de auditoria imutável. A validação de integridade binária assegura que os dados provenientes de fontes heterogêneas (Miro, SharePoint) sejam persistidos sem corrupção ou perda, garantindo a fidelidade histórica do projeto.           |
| **Acurácia de Detecção (IA)**         | **Segurança (Detecção de Anomalias)** | A mera persistência de logs é insuficiente para a segurança ativa. A medição de Precisão e Recall do modelo Google Gemini valida a capacidade do sistema de identificar vetores de ataque e erros operacionais de forma autônoma, diferenciando comportamentos legítimos de maliciosos. |
| **Latência E2E (p95)**                | **Eficiência de Desempenho**          | A auditoria é um processo contínuo e integrado ao fluxo de trabalho. A medição do percentil 95 (p95) da latência garante que a arquitetura assíncrona não introduza gargalos operacionais, mantendo a responsividade do sistema sob carga.                                              |
| **Nível de Automação (IaC)**          | **Manutenibilidade / Portabilidade**  | Visando a transferência de tecnologia para o Metrô-SP, a verificação da cobertura do Terraform assegura que o ambiente é agnóstico e replicável, mitigando riscos de _Vendor Lock-in_ configuracional e dependência de conhecimento tácito.                                             |

---

## 12.5 Trade-offs e Teorema CAP

A arquitetura do sistema Metro, baseada em microsserviços _Serverless_ e banco de dados NoSQL distribuído, foi projetada considerando as limitações impostas pelo Teorema CAP (Consistency, Availability, Partition Tolerance). Esta seção analisa as decisões de projeto frente à impossibilidade de garantir simultaneamente as três propriedades em um sistema distribuído.

### Análise de Particionamento e Disponibilidade

Em uma arquitetura baseada em nuvem (AWS), a **Tolerância ao Particionamento (P)** é um requisito mandatório, visto que falhas de comunicação entre zonas de disponibilidade ou serviços são inevitáveis. Dessa forma, a decisão arquitetural restringiu-se ao balanço entre Consistência (C) e Disponibilidade (A).

### Decisão Arquitetural: Modelo AP (Availability & Partition Tolerance)

O sistema foi projetado priorizando a **Disponibilidade (A)** na camada de ingestão de dados.

- **Racional:** O sistema de auditoria não deve, em nenhuma hipótese, interromper o fluxo operacional das ferramentas de origem (Miro/SharePoint). Se o sistema priorizasse a Consistência forte (CP) — bloqueando a resposta até que a IA finalizasse a análise — qualquer latência no modelo de IA causaria indisponibilidade no _front-end_ do usuário.
- **Evidência Empírica:** Os testes de **Latência E2E** corroboram essa decisão, demonstrando tempos de resposta determinísticos (< 200ms) independentemente da complexidade da análise posterior.

### Gestão da Consistência Eventual

Como consequência da escolha pelo modelo AP, o sistema adota o padrão de **Consistência Eventual** para o estado de "análise de segurança".

- **Janela de Inconsistência:** Existe um intervalo temporal (estimado em segundos) entre a persistência do dado bruto e a atualização do seu estado com o veredito da IA.
- **Mitigação de Riscos:** Para garantir que a consistência seja eventualmente atingida, utiliza-se o **Amazon EventBridge** e mecanismos de reprocessamento (Dead Letter Queues). Isso assegura que, embora a análise não seja síncrona, a garantia de entrega e processamento é mantida, alinhando a arquitetura aos requisitos de negócio sem comprometer a performance.

---

# 13. Tradeoffs Arquiteturais

&emsp;A transição da arquitetura descentralizada (SharePoint + Miro + Processos Manuais) para a nova arquitetura centralizada e automatizada (GitHub + AWS Serverless + IA) introduziu mudanças significativas. Abaixo, detalham-se os tradeoffs (relações de compromisso) identificados, onde o ganho em requisitos críticos exigiu concessões em outros aspectos.

## 13.1 Mapeamento de Tradeoffs de Arquitetura de Acordo com Requisitos Conflitantes

### A. Análise de Conflitos Custo-Benefício

&emsp;O principal conflito arquitetural identificado reside na tensão entre Inteligência/Segurança _versus_ Desempenho (Latência). A decisão de implementar uma camada de análise com IA (Google Gemini) e um log para cada transação trouxe um ganho expressivo na integridade dos dados, mas introduziu uma latência inerente ao processamento externo.

&emsp;Outro tradeoff relevante é "padronização" _versus_ "flexibilidade local": a nova arquitetura bloqueia o uso de cronogramas não padronizados ("criatividade" em planilhas isoladas) para garantir a interoperabilidade e leitura automática, sacrificando a liberdade individual dos gestores em prol da governança corporativa.

### B. Destaque dos Impactos nos Negócios

- **Financeiro e Operacional**: A arquitetura Serverless e o uso de IA transformaram o custo operacional. Houve uma redução drástica no custo de horas-homem desperdiçadas em tarefas manuais (redução da dependência de processos manuais de 80% para menos de 20%), permitindo que a equipe de PMO migrasse de funções de "digitação" para "análise estratégica". Contudo, isso introduziu novos custos variáveis de nuvem (AWS/Google) que não existiam no cenário on-premise ou licenciado anteriormente.

- **Estratégico**: A dependência de serviços externos (API do Google Gemini) cria um risco de continuidade que não existia no modelo de arquivos locais. No entanto, o ganho estratégico é a eliminação da "cegueira operacional", permitindo decisões baseadas em dados auditados e não em relatórios manuais sujeitos a erros.

## 13.2 Evidência dos Tradeoffs com Base em Medidas Realizadas

### A. Apresentação de Evidências dos Tradeoffs

&emsp;As simulações baseadas em Cadeias de Markov fornecem evidências quantitativas claras da troca entre "risco" e "controle". No cenário proposto, a precisão da detecção de anomalias subiu para 39,4% e o monitoramento ativo pela IA atingiu 76,2% do tempo de operação, resultando em uma queda de 94,1% nos incidentes confirmados. Em contrapartida, a avaliação dos limites do sistema evidenciou o custo desse controle: a dependência da latência e disponibilidade da API externa da IA, que pode atrasar a auditoria em comparação à gravação direta. O sistema aceitou pagar o preço da dependência externa para obter uma taxa de sucesso de rastreabilidade de 82,0% (contra 0% no cenário anterior).

### B. Discussão sobre Impactos no Sistema Antigo

&emsp;No sistema antigo (AS-IS), a ausência desses controles arquiteturais priorizava a disponibilidade imediata e a facilidade de uso local em detrimento da segurança. As medições mostram que essa escolha arquitetural resultava em um custo oculto severo: uma taxa de 27,3% de incidentes de segurança confirmados e uma operação que passava 48,2% do tempo em "operação normal cega" (sem detecção de falhas). A falta de mecanismos de validação na entrada gerava uma vulnerabilidade crítica onde dados corrompidos ou maliciosos eram aceitos como verdadeiros, exigindo esforço humano manual exaustivo para correção posterior.

---

# 14. Evolução Arquitetural

## 14.1. Timeline da Evolução: A Jornada de Maturação do Sistema

A construção da nova arquitetura do MetroHub não foi um salto linear, mas um processo evolutivo guiado pela mitigação de riscos e validação de Requisitos Não Funcionais (RNFs). Abaixo, consolidamos a timeline das Sprints e como cada fase contribuiu para sair de um modelo manual para uma arquitetura inteligente.

| Fase / Sprint | Foco da Evolução | Entregável Arquitetural | RNF Controlado |
| :--- | :--- | :--- | :--- |
| **Sprint 1 & 2: Diagnóstico** | Mapeamento do "AS-IS" e identificação de dores. | Descoberta dos "pontos de quebra" entre Miro e SharePoint. Identificação da falta de logs. | **Análise de Negócio** (Identificação da falta de Rastreabilidade). |
| **Sprint 3: Estratégia** | Definição do "TO-BE" e Seleção de Tecnologias. | Decisão pelo modelo **Serverless** (AWS) para reduzir OPEX e **NoSQL** (DynamoDB) para flexibilidade. | **Escalabilidade** e **Manutenibilidade** (Decisão por IaC/Terraform). |
| **Sprint 4: Fundação** | Implementação do Core de Ingestão. | Construção do Pipeline: API Gateway + Lambda + DynamoDB. O sistema passa a ouvir e gravar eventos. | **Rastreabilidade** (Garantia de ingestão e persistência de dados brutos). |
| **Sprint 5: Inteligência** | Implementação de IA e Validação Matemática. | Integração com **Google Gemini** para análise semântica e Simulação de **Cadeias de Markov** para prova de conceito. | **Segurança** (Detecção de anomalias) e **Confiabilidade** (Validação estatística). |

---

## 14.2. Business Drivers e Desafios de Evolução: Diagnóstico do Sistema Atual (AS-IS)

&emsp;O sistema atual do Metrô de São Paulo opera como um **Escritório de Gestão de Portfólio (PMO)**, responsável por centralizar, monitorar e auditar projetos estratégicos de infraestrutura e transporte.

### Business Drivers do sistema atual
&emsp;A arquitetura vigente (AS-IS) foi concebida com focos específicos que, embora funcionais no passado, hoje representam limitadores severos:

1.  **Centralização Documental (SharePoint):** O principal driver é o registro formal. O sistema atua como um repositório passivo para centralizar os Termos de Abertura de Projeto (TAP).
2.  **Monitoramento Visual (Power BI):** A agregação de valor ocorre através de dashboards que exibem a evolução física e financeira.
3.  **Colaboração Visual (Miro):** Foco na ideação e planejamento estratégico inicial através de Mapas de Benefício.

**Status:** O sistema suporta o ciclo de vida básico, mas opera como um ecossistema híbrido e fragmentado, dependendo de processos manuais para integrar ferramentas Microsoft (SharePoint, Excel, Power BI) e ferramentas de colaboração (Miro).

---

&emsp;O diagnóstico da arquitetura atual revela que o PMO opera sob certa ineficiência operacional. A gestão é reativa, dependendo que um humano encontre um erro para que ele seja corrigido.

### Os "Pontos de Quebra" (Vulnerabilidades Críticas)

Identificamos três gargalos estruturais que impedem a evolução do negócio:

1.  **A Quebra da Integridade (Miro → SharePoint):**
    * **O Problema:** O planejamento estratégico (Mapa de Benefícios) é exportado como um PDF estático ("uma foto").
    * **O Impacto:** Dados estratégicos precisam ser redigitados manualmente no SharePoint. Não há vínculo digital entre o planejado e o executado.
    * **Consequência:** Risco altíssimo de inconsistência de dados na criação do TAP.

2.  **A Quebra de Interoperabilidade (Cronogramas):**
    * **O Problema:** O sistema é incapaz de ler cronogramas não padronizados (Excel, Project).
    * **O Impacto:** O reporte de avanço (Previsto vs. Realizado) é feito manualmente pelos líderes de projeto.
    * **Consequência:** Decisões estratégicas são tomadas com base em dados inseridos manualmente, frequentemente defasados ou errados.

3.  **A Quebra de Segurança (Ausência de Detecção):**
    * **O Problema:** O sistema confia cegamente no input. Se um dado anômalo é inserido (ex: regressão de progresso de 90% para 50%), ele é aceito.
    * **O Impacto:** 48.2% do tempo o sistema opera em "normalidade cega", sem monitoramento ativo.
    * **Consequência:** Vulnerabilidade a manipulação de dados e erros operacionais não detectados.

---

### Evidências Quantitativas (Baseado em Simulações e Dados Reais)

A análise do cenário AS-IS, suportada por simulações de Cadeia de Markov e volumetria atual, apresenta os seguintes dados:

| Indicador | Dado (AS-IS) | Interpretação |
| :--- | :--- | :--- |
| **Volume Documental** | **15.000+** docs/projeto | Carga massiva de dados não estruturados (PDFs, Excel) impossíveis de auditar manualmente. |
| **Taxa de Falha de Integridade** | **100%** | Em simulações de longo prazo, a probabilidade de um documento manter sua integridade sem log imutável tende a zero. |
| **Incidentes Confirmados** | **27.3%** | Quase um terço das operações resulta em incidentes de segurança ou dados devido à falta de prevenção. |
| **Precisão de Detecção** | **12.6%** | A triagem manual gera alta taxa de falsos positivos e fadiga de alertas. |
| **Custo de Processo** | **80% Manual** | A maior parte do tempo da equipe é gasta em tarefas repetitivas (redigitação), não em análise. |

---

### Desafios de Crescimento e Evolução de Negócio

&emsp;Para que o Metrô de São Paulo possa escalar sua gestão de portfólio e adotar tecnologias emergentes (IA), o sistema atual apresenta os seguintes desafios:

### 1. Incapacidade de Escala Linear
O modelo atual escala custos linearmente com o volume de projetos.
* **Desafio:** Para dobrar o número de projetos monitorados, seria necessário dobrar o número de analistas de PMO para realizar a conferência manual de dados entre Miro, Excel e SharePoint.

### 2. Transformação do Papel do Gestor
O negócio exige uma mudança no perfil dos colaboradores.
* **Desafio:** Atualmente, líderes de projeto atuam como "digitadores de relatórios". O negócio precisa evoluir para que atuem como "validadores de estratégia", mas a arquitetura atual prende o capital humano em tarefas de baixo valor agregado.

### 3. Risco de Compliance (LGPD e Auditoria)
A gestão pública exige rastreabilidade total.
* **Desafio:** Com logs descentralizados e parciais, o sistema atual não consegue responder de forma confiável à pergunta "Quem alterou este dado e quando?", expondo a organização a riscos legais e administrativos.

---

### Conclusão

&emsp;O sistema atual cumpriu seu papel de digitalizar processos básicos, mas atingiu seu teto evolutivo. Ele é caracterizado por **alta fricção operacional, baixa confiabilidade de dados e segurança reativa**. A evolução para uma arquitetura baseada em eventos, logs imutáveis e análise ativa por IA não é apenas uma melhoria técnica, mas um imperativo de negócio para garantir a sustentabilidade e a governança do portfólio do Metrô.


## 14.3 Riscos e Oportunidades como Requisitos Não Funcionais  

### **RNF 1 — Segurança**
**Riscos associados:**
- Exposição de dados sensíveis (R1)  
- Vazamento via Copilots (R2)  
- Segredos expostos em repositórios (R7)  
- Riscos LGPD (R9)  
- Commits sem revisão (R6)

**Como o sistema atual falha:**  
O SharePoint aceita links públicos, versionamento superficial e não detecta alterações suspeitas.

---

### **RNF 2 — Rastreabilidade**
**Riscos associados:**
- Logs indisponíveis (R8)  
- Sincronização inconsistente SharePoint ↔ GitHub (R3)  
- Ausência de histórico detalhado

**Como o sistema atual falha:**  
Miro → PDF estático  
SharePoint → histórico limitado  
PMO → auditoria manual e lenta

---

### **RNF 3 — Disponibilidade e Tolerância a Falhas**
**Riscos associados:**
- Indisponibilidade Microsoft 365 (R12)  
- Falha de backup (R13)  
- Pipeline lenta e instável (R14)

---

### **RNF 4 — Interoperabilidade**
**Riscos associados:**
- Limites do SharePoint (R5)  
- Limites de API/Rate Limits (R4)  
- Não leitura de cronogramas não padronizados

---

### **RNF 5 — Integridade dos Dados**
**Riscos associados:**
- Atrasos na replicação (R10)  
- Relatórios desatualizados (R11)  
- Ausência total de validação semântica, regressões e inconsistências

---

### **Oportunidade 1 — IA para Detecção de Anomalias (Segurança/Integridade)**
IA identifica comportamentos suspeitos que eram invisíveis no AS-IS.

**Impacto:**  
- Sistema proativo  
- Alertas automáticos  
- Redução drástica de inconsistências

---

### **Oportunidade 2 — Melhoria de SLA/SLO**
A nova arquitetura fornece evidências reais de disponibilidade, falhas e reprocessos.

---


### **Oportunidade 3 — Interoperabilidade via Logs + IA**
A IA interpreta as mudanças e alerta sobre anomalias.

---

### **Evidências do TO-BE**

| RNF | Evidência Esperada |
|------|--------------------|
| Segurança | >95% detecção de acessos indevidos; <5 min resposta a incidentes; >99% bloqueio de uploads maliciosos |
| Rastreabilidade | Auditoria < 2 min; logs ausentes < 1%; versionamento válido > 98% |
| Disponibilidade | SLO monitorado em pipeline; evidência via logs; estabilidade crescente |
| Integridade | IA detectando regressões, inconsistências, alterações suspeitas |
| Interoperabilidade | Captação por evento + análise semântica |

---

### **Pitch – Riscos e Oportunidades (Estratégias)**

&emsp;O sistema atual do PMO foi projetado para armazenar documentos, não para garantir segurança, rastreabilidade e integridade em escala. A combinação de Miro, SharePoint e Power BI cria pontos de quebra operacionais e riscos críticos, com dados descentralizados e difícil auditoria. 

&emsp;A nova arquitetura transforma esse cenário ao consolidar tudo em um **hub de auditoria imutável no GitHub**, enquanto uma IA analisa continuamente os logs em busca de anomalias e inconsistências. Riscos de segurança, falhas de rastreabilidade e erros humanos tornam-se oportunidades de automação, precisão, confiabilidade e visão estratégica. O PMO migra de um modo reativo e manual para uma operação proativa, monitorada, inteligente e resiliente.

---

## 14.4. Seleção e Foco dos RNFs

### **RNF Selecionado 1 — Rastreabilidade (RNF Fundamental)**

#### **Por que foi escolhido?**
- É impossível auditar o sistema atual com segurança.  
- O Miro gera PDFs estáticos e o SharePoint possui históricos incompletos.  
- Não existe “quem alterou o quê e quando” de forma confiável.  
- Sem rastreabilidade, a IA não pode operar.

#### **Evidências do Problema no AS-IS**
- Auditorias exigem horas/dias.  
- Logs descentralizados ou inexistentes.  
- PMO precisa verificar manualmente inconsistências.

#### **Meta no TO-BE**
- Auditorias em segundos  
- 100% das alterações registradas

---

### **RNF Selecionado 2 — Segurança/Integridade (Detecção de Anomalias)**

#### **Por que foi escolhido?**
- O sistema atual aceita qualquer dado como verdadeiro.  
- Não há análise de regressões, padrões suspeitos ou adulterações.  
- Dados inconsistentes alimentam relatórios estratégicos sem validação.  

#### **Evidências do Problema no AS-IS**
- Variações bruscas de orçamento não detectadas  
- Edição fora do horário comercial ignorada  
- Regressão de progresso não percebida  
- 0 mecanismos de detecção automatizada

#### **Meta no TO-BE**
- IA identificando padrões anômalos  
- Alertas em tempo real  
- Melhoria de integridade e confiança dos dados

---

### **Evidências da Seleção dos RNFs**

#### **Evidências do Processo**
- Matriz de risco 3×5 mostrou riscos críticos de segurança e rastreabilidade.  
- Vulnerabilidades recorrentes nos fluxos do SharePoint e Miro.  
- Gargalos operacionais por falta de versionamento real.  
- Impacto direto na tomada de decisão do PMO.

#### **Evidências do Valor de Negócio**
- RNFs selecionados eliminam os principais pontos de quebra.  
- Habilitam a IA, que depende de logs completos.  
- Garantem integridade, confiabilidade e governança.

---

### **Pitch — Identificação e Seleção dos RNFs**
&emsp;A seleção dos RNFs não foi feita pela necessidade operacional e pelo impacto direto no negócio. Entre todas as vulnerabilidades do AS-IS, duas se destacam: a incapacidade do sistema de rastrear mudanças e a incapacidade de analisar se essas mudanças são coerentes. 

&emsp;A nova arquitetura transforma esses riscos em pilares: Toda decisão arquitetural deriva desses dois RNFs, que sustentam o resto da solução — interoperabilidade, disponibilidade, segurança e eficiência.

&emsp;Esses RNFs foram selecionados porque são as peças fundamentais que elevam o sistema de um conjunto de ferramentas isoladas para uma plataforma segura, inteligente e resiliente.

---

## 14.5. Componentes e Tecnologias Utilizadas
&emsp;Esta seção detalha a stack tecnológica selecionada para a nova arquitetura do PMO do metrô. A escolha das tecnologias foi guiada pelos Business Drivers de **Rastreabilidade** e **Segurança**, adotando uma abordagem **Serverless (Sem Servidor)** e **Event-Driven (Orientada a Eventos)** para maximizar a escalabilidade e minimizar custos operacionais (OPEX).

### Visão Geral da Stack

| Camada | Tecnologia Principal | Componentes Específicos |
| :--- | :--- | :--- |
| **Entrada (Ingestion)** | AWS Serverless | API Gateway, Lambda (Node.js) |
| **Persistência** | NoSQL Database | Amazon DynamoDB, DynamoDB Streams |
| **Processamento e IA** | AWS Lambda + Google AI | Lambda (Python), Google Gemini, S3 (Layers) |
| **Notificação** | AWS Messaging | Amazon SES, Lambda (Node.js) |
| **Infraestrutura** | IaC (Infrastructure as Code) | Terraform |
| **Qualidade** | Testing Frameworks | Pytest, Jest, Moto, GitHub Actions |

---

### Detalhamento dos Componentes e Justificativas

&emsp;Abaixo, descrevemos cada componente implementado na arquitetura "TO-BE" e a racionalidade por trás de sua escolha, considerando os trade-offs analisados.

#### Camada de Ingestão e API
&emsp;Responsável por receber os dados dos sistemas de origem (Miro, SharePoint/Simulador) de forma segura e performática.

- **Amazon API Gateway (HTTP API)**
  - **Função:** Ponto de entrada único para o sistema, expondo endpoints REST (`POST /logs`).
  - **Justificativa:** Serviço gerenciado que oferece proteção nativa contra ataques (DDoS), controle de tráfego (Throttling) e baixo custo. A escolha pelo modelo HTTP API (vs REST API) priorizou a performance e menor latência para a ingestão rápida.

- **AWS Lambda `receive_data` (Runtime: Node.js)**
  - **Função:** Ingestão, validação de schema, normalização de dados e cálculo de features derivadas (ex: `is_night_operation`).
  - **Justificativa:** A natureza *event-driven* permite escalar de zero a milhares de requisições simultâneas sem provisionamento de servidores. O Node.js foi escolhido para esta função devido ao seu excelente desempenho em operações de I/O assíncronas (Network/DB).

#### Camada de Persistência (Log Imutável)
&emsp;O coração da rastreabilidade do sistema, garantindo que nenhum dado seja perdido ou alterado indevidamente.

- **Amazon DynamoDB**
  - **Função:** Armazenamento dos logs de auditoria no formato NoSQL (Schemaless).
  - **Justificativa:**
    - **Performance de Escrita:** Capaz de lidar com picos de ingestão (Write-heavy workload).
    - **Flexibilidade:** Permite armazenar estruturas de dados variáveis (logs do Miro vs. logs do Project) sem migrações de schema rígidas.
    - **Custo:** O modelo *On-Demand* elimina custos de capacidade ociosa.
    - **Streams:** Recurso nativo fundamental para a arquitetura orientada a eventos, acionando o processamento apenas quando novos dados chegam.

#### Camada de Inteligência e Processamento (Segurança)
&emsp;Responsável pela análise cognitiva e detecção de anomalias que regras estáticas não capturam.

- **AWS Lambda `process_data` (Runtime: Python 3.12)**
  - **Função:** Orquestrador da análise. Lê do DynamoDB Stream, prepara o prompt e invoca a IA.
  - **Justificativa:** Python é a linguagem nativa para Data Science e IA. A separação em uma Lambda dedicada implementa o padrão CQRS (segregação entre escrita e leitura/processamento), evitando que a análise pesada bloqueie a ingestão de dados.

- **Google Gemini (Modelos: 1.5 Flash / 2.0 Flash)**
  - **Função:** Motor de IA Generativa para análise semântica e comportamental dos logs.
  - **Justificativa:** Ao contrário de regras estáticas (ex: `if valor > x`), o Gemini consegue interpretar contexto (ex: "texto corrompido", "justificativa incoerente"). O modelo "Flash" foi escolhido pelo equilíbrio ideal entre baixa latência e custo reduzido para alto volume de requisições.

- **AWS Lambda Layers + Amazon S3**
  - **Função:** Gerenciamento de dependências pesadas (`google-genai`, `pydantic`).
  - **Justificativa:** O limite de tamanho de deploy da AWS Lambda (50MB zipado) impede o upload direto dessas bibliotecas. A solução arquitetural foi utilizar o S3 para armazenar as Layers, permitindo que a função carregue o ambiente de IA dinamicamente.

#### Camada de Notificação e Resposta
&emsp;Fecha o ciclo de segurança alertando os gestores proativamente.

- **AWS Lambda `send_email`**
  - **Função:** Formatação segura (sanitização HTML) e envio de alertas.
  - **Justificativa:** Desacoplamento da lógica de notificação. Se o serviço de e-mail falhar, isso não afeta a análise nem a ingestão.

- **Amazon SES (Simple Email Service)**
  - **Função:** Serviço de entrega de e-mails transacionais.
  - **Justificativa:** Alta entregabilidade e integração nativa com o ecossistema AWS, eliminando a necessidade de gerenciar servidores SMTP.

#### Infraestrutura e DevOps
&emsp;Garante que o ambiente seja reprodutível, testável e auditável.

- **Terraform (Infrastructure as Code - IaC)**
  - **Função:** Provisionamento e gerenciamento de todo o ciclo de vida da infraestrutura.
  - **Justificativa:** Permite versionar a infraestrutura (Git), garantindo que os ambientes de desenvolvimento, teste e produção sejam idênticos. Mitiga parcialmente o *Vendor Lock-in* ao usar uma linguagem declarativa padrão de mercado.

- **GitHub Actions**
  - **Função:** Pipeline de CI/CD e execução de testes automatizados.
  - **Justificativa:** Automação do fluxo de desenvolvimento, rodando testes de rastreabilidade (batch stress tests) periodicamente para garantir a integridade do sistema.

- **Frameworks de Teste (Jest, Pytest, Moto)**
  - **Função:** Validação unitária, integração e mocks.
  - **Justificativa:** A biblioteca **Moto** é crucial para simular serviços da AWS (como DynamoDB) localmente, permitindo testar a lógica de negócio sem incorrer em custos de nuvem.

### Resumo dos Benefícios da Stack Escolhida

&emsp;A combinação dessas tecnologias permitiu atingir os resultados mensurados na Sprint 5:

1.  **Redução de Custos:** Migração de servidores dedicados para modelo *pay-per-use* (-92.5% OPEX estimado).
2.  **Escalabilidade:** Capacidade comprovada de processar 50+ requisições simultâneas sem degradação.
3.  **Segurança:** IA integrada detectando 94% das anomalias que passavam despercebidas.
4.  **Manutenibilidade:** Separação clara de responsabilidades em microsserviços.

---

## **14.5. Simulação do sistema atual**
**Diagnóstico e Pitch: A Vulnerabilidade da Arquitetura AS-IS**

Para validar a necessidade de evolução, submetemos a arquitetura atual (baseada em SharePoint, Miro e processos manuais) a simulações de estresse utilizando **Cadeias de Markov** e modelagem comportamental. O objetivo foi quantificar matematicamente os riscos operacionais que, até então, eram apenas percepções qualitativas.

Os resultados das simulações (detalhados na **Seção 3** e **Seção 9**) diagnosticam o sistema atual não apenas como ineficiente, mas como estruturalmente vulnerável.

#### **1. O Cenário de Segurança: "Cegueira Operacional"** 
A simulação do fluxo de detecção de anomalias revelou que a arquitetura atual é fundamentalmente reativa. Como não existe um motor de análise contínua, o sistema "confia cegamente" em qualquer input.

* **Evidência de Cegueira:** O sistema passa **48.2% do tempo em "operação normal" sem nenhum monitoramento**, deixando uma janela massiva para que erros ou ataques ocorram sem detecção.
* **Alta Taxa de Incidentes:** Devido à falta de prevenção, **27.3%** das operações simuladas resultaram em incidentes de segurança confirmados no longo prazo.
* **Baixa Eficácia Humana:** A dependência da triagem manual resultou em uma precisão de apenas **12.6%**, gerando **8% de falsos positivos** — o que causa fadiga de alerta nos gestores e descredibiliza os controles existentes.

#### **2. O Cenário de Rastreabilidade: O "Funil de Falha"** 
A simulação do ciclo de vida documental (criação, edição, armazenamento) evidenciou que a falta de logs imutáveis torna impossível garantir a integridade dos dados ao longo do tempo.

* **Convergência para o Erro:** O modelo matemático demonstrou que, no cenário AS-IS, a probabilidade de um documento manter sua integridade auditável tende a **0%**. Inevitavelmente, **100% dos documentos convergem para o estado de "Falha Total" (CI - Comprometimento de Integridade)** devido à volatilidade dos logs manuais e à desconexão entre Miro e SharePoint.
* **Ausência de Recuperação:** Uma vez que a integridade é perdida (ex: um dado é sobrescrito sem log), o sistema atual não possui mecanismos de recuperação (rollback) confiáveis.

#### **Conclusão do Pitch (AS-IS)**
As simulações comprovam que a arquitetura atual atua como um **"Funil de Falha"**: ela aceita dados sem validação e degrada a integridade da informação ao longo do tempo. A mudança não é uma questão de "melhoria de performance", mas de **sobrevivência da governança**, pois o sistema atual é matematicamente incapaz de garantir a segurança e a rastreabilidade exigidas pelo negócio.





---

## **14.6. Decisões arquiteturais e simulações**
**Evidências e Pitch: Do Caos Manual à Inteligência Automatizada**

Para reverter o cenário de vulnerabilidade diagnosticado na seção anterior, a nova arquitetura foi desenhada com base em duas diretrizes inegociáveis: **Auditoria** e **Análise Proativa**. As decisões técnicas foram validadas por novas simulações de Cadeia de Markov, comprovando a eficácia das táticas adotadas.

#### **1. Táticas Arquiteturais e Decisões Chave**
Abandonamos o modelo monolítico e manual em favor de uma arquitetura **Serverless e Orientada a Eventos**, focada em escalabilidade e inteligência. As principais táticas implementadas foram:

* **Ingestão Desacoplada (API Gateway + Lambda):** Para eliminar os gargalos manuais, implementamos uma porta de entrada capaz de receber eventos de múltiplas fontes (Miro, SharePoint) de forma assíncrona, garantindo que a captura do dado nunca bloqueie a operação do usuário.
* **Persistência Schemaless (DynamoDB):** Para resolver o RNF de Rastreabilidade, adotamos um banco NoSQL para criar um log de auditoria imutável ("Append-Only"). Isso permite armazenar estruturas de dados variadas sem rigidez de schema, garantindo que "nenhum dado seja deixado para trás".
* **Análise Cognitiva (Google Gemini + Lambda Python):** Para resolver o RNF de Segurança, substituímos a validação humana por IA Generativa. Diferente de regras estáticas (ex: `if x > 10`), o Gemini analisa a semântica e o contexto das alterações, identificando anomalias complexas como "textos corrompidos" ou "justificativas incoerentes".

#### **2. Evidências da Simulação (Cenário TO-BE)**
A modelagem matemática do novo sistema (detalhada na **Seção 9**) demonstra uma transformação radical nos indicadores de risco e qualidade. O sistema deixa de convergir para a falha e passa a convergir para o sucesso.

**Resultados de Segurança (Impacto da IA):**

* **Redução de Incidentes:** A taxa de incidentes confirmados despencou de **27.3% (AS-IS) para apenas 1.6% (TO-BE)**, uma redução de **94.1%** no risco operacional.
* **Monitoramento Ativo:** O tempo de operação monitorada por inteligência saltou de **4.0% para 76.2%**, garantindo vigilância proativa na maior parte do ciclo de vida do projeto.
* **Precisão:** A precisão na detecção de ameaças subiu de **12.6% para 39.4%**, com redução drástica de falsos positivos, aumentando a confiança dos gestores no sistema.

**Resultados de Rastreabilidade (Impacto do Log Imutável):**

* **Garantia de Integridade:** A taxa de sucesso na rastreabilidade (documentos em estado íntegro/auditável) subiu de **0% para 82.0%**.
* **Resiliência:** Mesmo quando ocorrem falhas, os mecanismos de recuperação assistida garantem que **85%** dos casos sejam corrigidos, evitando a perda total de dados que era certa no sistema anterior.

### **Pitch da Solução (TO-BE)**
A arquitetura proposta transforma o PMO de um **"Funil de Falha"** para um **"Funil de Sucesso"**. Aceitamos o trade-off de introduzir dependências externas (API de IA) e latência de processamento assíncrono em troca de um ganho exponencial em segurança e governança.

O novo sistema não apenas armazena dados; ele **entende** os dados. Saímos de uma operação onde 100% dos documentos tendiam à degradação para um ambiente onde **82% da integridade é garantida matematicamente**, permitindo que o Metrô escale sua operação com segurança auditável e inteligência preditiva.

# Referências

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
