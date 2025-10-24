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
_(Descreva o contexto do parceiro, o problema identificado e a motivação para o desenvolvimento da solução.)_

## 1.3 Objetivo
_(Apresente o objetivo geral e os objetivos específicos do projeto.)_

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

Esta seção deve apresentar a **modelagem comportamental** do sistema atual e os **experimentos de simulação** realizados para observar seu comportamento frente a cenários críticos, especialmente aqueles relacionados a **Requisitos Não Funcionais (RNFs)**, como desempenho, segurança, privacidade e tolerância a falhas.

---

## 3.1 Estrutura Estática do Modelo
_(Apresente os elementos e parâmetros da simulação, evidenciando como o modelo representa o comportamento do sistema atual.)_

- **Elementos do sistema envolvidos nos RNFs selecionados:**  
  _(Liste os componentes, módulos, serviços ou processos do sistema que serão considerados na simulação, e associe-os aos RNFs analisados.)_

- **Estrutura e conexões entre os elementos:**  
  _(Descreva as relações entre os componentes simulados e justifique a escolha dos parâmetros de simulação. Pode incluir diagramas, fluxos de dados, filas, threads e elementos paralelos de processamento.)_

---

## 3.2 Modelagem Comportamental e Simulação dos RNFs
_(Descreva os cenários de simulação definidos, os dados utilizados, as execuções realizadas e os resultados obtidos.)_

- **Cenários de simulação:** _(Liste os cenários e parâmetros simulados.)_  
- **Dados e evidências:** _(Apresente os registros de simulação e as métricas observadas.)_

---

## 3.3 Consolidação dos Resultados da Simulação
_(Apresente uma análise integrada dos resultados obtidos nas simulações, destacando os principais achados e implicações para a arquitetura do sistema.)_

---

# 4. Arquitetura do Sistema Novo – Especificação de Requisitos

Esta seção descreve a **evolução do sistema** a partir da análise do estado atual, detalhando os **requisitos funcionais e não funcionais** (com base nas normas ISO/IEC 25010 e ISO/IEC 10746).  
O objetivo é evidenciar as melhorias esperadas no sistema novo, considerando **usabilidade, desempenho, segurança, confiabilidade e tolerância a falhas**.

---

## 4.1 Requisitos Não Funcionais do Sistema Novo

O mapeamento dos RNFs foi realizado a partir da análise do sistema atual (AS-IS), onde a gestão do portfólio estratégico depende de uma arquitetura descentralizada. O planejamento estratégico (Mapas de Benefícios) é feito em ferramentas visuais (ex: Miro), enquanto a execução e o monitoramento (cronogramas, TAPs, relatórios) ocorrem em listas do SharePoint, planilhas (Excel) e arquivos de projeto (MS Project). A conexão entre essas esferas é majoritariamente manual, gerando diversas vulnerabilidades.
### Requisitos vulneráveis no sistema atual:

Com base na análise dos relatórios e transcrições o sistema atual apresenta diversas vulnerabilidades de requisitos não funcionais, decorrentes de sua arquitetura descentralizada (Miro + SharePoint + Power BI) e baseada em processos manuais:

1. **Rastreabilidade**: A hierarquia de valor (Programa → Projeto → Benefícios) é definida em um ambiente visual, mas o resultado é um artefato estático (ex: "foto" ou PDF). Essa informação estratégica não é transferida para a base de dados operacional (SharePoint), quebrando a cadeia de valor. Torna-se impossível rastrear automaticamente se o avanço de um projeto está, de fato, contribuindo para o benefício estratégico que o justificou.

2. **Segurança (Gestão de Acesso)**: O processo de permissão é fragmentado e manual. A equipe do PMO precisa criar grupos de acesso "na mão" no SharePoint e, separadamente, cadastrar usuários "na mão" no Power BI (para aplicar a Segurança em Nível de Linha - RLS). Isso representa um gargalo operacional e um risco de compliance, pois erros humanos podem conceder acesso a dados confidenciais.

3. **Interoperabilidade**: O sistema não possui capacidade de ler ou interpretar arquivos não padronizados. Como a gestão de cronogramas é livre (Excel, Project, etc.), o sistema não consegue extrair dados de avanço (previsto vs. realizado) das fontes originais, dependendo que os líderes de projeto insiram manualmente esses números em listas do SharePoint.

4. **Integridade e Consistência dos Dados**: Como consequência da falta de interoperabilidade, os dados de status de projeto são inseridos manualmente. Isso cria um risco de inconsistência, onde o relatório de status (no SharePoint) pode não refletir a realidade do arquivo de cronograma, levando a decisões baseadas em dados defasados ou incorretos.

5. **Usabilidade e Eficiência**: A arquitetura atual impõe uma alta carga de trabalho manual e repetitivo aos usuários (PMO e Líderes de Projeto), como a redigitação de dados do Mapa de Benefícios para o Termo de Abertura do Projeto (TAP) e o preenchimento manual de relatórios de status mensais.

6. **Disponibilidade da Informação**: A informação estratégica (ex: "Qual a probabilidade deste benefício ser atingido?") não está disponível em tempo real, dependendo de análises e consolidações manuais trabalhosas.


### Seleção dos RNFs críticos (2 a 4): 

Com base nas vulnerabilidades listadas e no objetivo de negócio (evoluir para uma gestão de portfólio assistida por IA), três RNFs foram selecionados como críticos, pois funcionam como pilares interdependentes para a nova arquitetura:

- **Rastreabilidade**: É o pilar estratégico. O business driver central do novo sistema é habilitar análises preditivas e estratégicas (ex: simular portfólios, calcular probabilidade de benefícios). Sem uma base de dados única que conecte o benefício (do Miro) ao avanço do projeto (do SharePoint/Cronograma), não é possível estruturar uma IA que seja treinada e consiga realizar essas análises.

- **Interoperabilidade**: É o pilar da automação. Um dos principais drivers é reduzir a carga manual. A nova IA deve "ler e resumir" os múltiplos formatos de cronograma para automatizar o preenchimento de status. Sem interoperabilidade, o sistema continua dependendo de inserção manual, e o ganho de eficiência não é realizado.

- **Segurança** É o pilar da fundação. A nova arquitetura centralizará dados estratégicos e permitirá o acesso via IA. Isso aumenta o risco se a gestão de acesso não for robusta. Automatizar o provisionamento (um requisito do PMO) é essencial para mitigar o risco de compliance e garantir que a automação não exponha dados confidenciais.

---

## 4.2 Justificativas e Melhorias Esperadas

A nova arquitetura (TO-BE) é projetada para endereçar diretamente as vulnerabilidades dos três RNFs críticos selecionados.

Controle de riscos e mitigação:

**Rastreabilidade**: A nova arquitetura implementará uma base de dados estruturada e unificada (ex: Dataverse). O Mapa de Benefícios deixará de ser um artefato estático e passará a ser uma interface de input para esta base.

- Risco Mitigado: Corrige a quebra na cadeia de valor. O sistema (e a IA) passa a ter visibilidade completa, mitigando o risco de projetos desalinhados com a estratégia ou que não entregam os benefícios esperados. O TAP poderá ser gerado automaticamente a partir dos dados já inseridos.

- Melhorias em usabilidade e experiência: A experiência do usuário muda de "arqueologia de dados" (comparar PDFs estáticos com listas de SharePoint) para "análise on-demand". O usuário poderá perguntar à IA, em linguagem natural, sobre o status de um benefício.

**Segurança (Gestão de Acesso)**: A nova arquitetura tratará a segurança como parte do ciclo de vida do projeto, implementando o provisionamento automático de acesso.

- Risco Mitigado: Corrige o risco de compliance e o erro humano. Ao criar um projeto, o sistema automaticamente criará os grupos no SharePoint/AD e aplicará as regras RLS no Power BI, baseado em regras de negócio centralizadas. Isso elimina o gargalo e garante que as permissões sejam aplicadas corretamente.

- Melhorias em usabilidade e experiência: O PMO é liberado do gargalo operacional de setup de projetos. A criação de um novo projeto (e suas permissões) passa de um processo manual de horas para uma ação automatizada de minutos.

**Interoperabilidade:** A solução incluirá um fluxo de ingestão de dados assistido por IA, capaz de ler, interpretar e padronizar os diferentes formatos de cronograma (Project, Excel) anexados ao projeto.

- Risco Mitigado: Corrige a dependência de inserção manual e o risco de dados inconsistentes. O sistema passa a ler a "fonte da verdade" (o arquivo de cronograma), garantindo a acurácia dos dados de avanço e habilitando a automação dos relatórios.

- Melhorias em usabilidade e experiência: O líder de projeto deixa de ser um "digitador de status" e passa a ser um "validador". A IA irá ler o cronograma e sugerir o rascunho do relatório de status mensal, exigindo apenas a revisão e o ajuste fino do gestor.


### Indicadores e evidências de melhoria:



| RNF Crítico | Indicador de Melhoria | Sistema Atual (AS-IS) | Sistema Novo (TO-BE) |
| :--- | :--- | :--- | :--- |
| **Rastreabilidade** | Tempo para correlacionar o avanço de um projeto ao seu benefício estratégico. | **Horas/Dias.** <br> (Análise manual, comparando arquivos PDF com listas). | **Segundos.** <br> (Consulta em tempo real via agente de IA). |
| **Segurança** | Tempo para provisionar o acesso completo de um novo projeto (SharePoint + Power BI). | **Horas.** <br> (Processo manual, fragmentado e sujeito a erros). | **Minutos.** <br> (Processo automatizado e centralizado). |
| **Interoperabilidade** | Tempo gasto por líderes de projeto na elaboração do relatório de status mensal. | **Horas/Mês.** <br> (Coleta manual de dados do cronograma e digitação no SharePoint). | **Minutos/Mês.** <br> (Revisão e validação do rascunho gerado pela IA). |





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