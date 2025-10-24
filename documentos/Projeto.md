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
_(Descreva o sistema atual sob a ótica arquitetural e de negócio, destacando seus pontos fortes e oportunidades de melhoria.)_

### Business Drivers e Finalidade Baseada em Dados
- **Setor de aplicação:** _(Informe o(s) setor(es) ou domínio(s) de atuação do sistema.)_
- **Adição de valor:** _(Explique como o sistema agrega valor ao negócio ou aos usuários.)_
- **Processos de negócio e fluxos críticos suportados:**  
  _(Descreva os fluxos de negócio suportados e o papel do sistema nesses fluxos. Inclua diagramas, fluxogramas ou tabelas se necessário.)_
- **Volumes operacionais:**  
  _(Informe dados quantitativos como número de usuários, transações, registros, incidentes ou falhas relevantes.)_
- **Estratégias de crescimento:**  
  _(Explique planos ou estratégias de evolução do sistema frente aos desafios identificados.)_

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

Limites e disponibilidade de plataformas: os itens R3, R4, R5 e R12 pedem uso de notificações de mudança do Graph com repetição e retrooff, paginação e indexação para contornar limites de consulta, atenção ao limite de 5.000 itens em listas e acompanhamento da saúde dos serviços Microsoft 365 para gerir incidentes.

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