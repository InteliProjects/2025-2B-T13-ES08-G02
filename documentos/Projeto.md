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
# 2) Mapeamento de Riscos e Oportunidades (com matriz de risco)

## Introdução

Este capítulo identifica e prioriza **riscos** e **oportunidades** do projeto para o **Metrô-SP**, tomando como base o fluxo **AS-IS** do portfólio (Forms, Excel, SharePoint/Lists, Teams, Power Automate, Power BI, Miro e Copilot) e o **TO-BE** com uma **pipeline de integração SharePoint ⇄ GitHub** (versionamento por branches/commits/GitFlow e uso de IA do GitHub/Copilot apenas como serviço). 

O mapeamento segue os princípios do **ISO 31000** (gestão de riscos) e o processo de avaliação do **NIST SP 800-30** (identificar, analisar, avaliar, tratar e monitorar riscos). ([ISO][1])
Para níveis de serviço, adotamos a terminologia **SLI/SLO/SLA** e **error budget** conforme **SRE**. ([sre.google][2])

---

## Desenvolvimento

### Matriz de risco (qualitativa 5×5)

*Escala:* **Probabilidade (P)** e **Impacto (I)** de 1 (baixo) a 5 (alto). **Nível = P×I**.
*Âmbitos:* **A. Riscos ligados ao sistema** (técnico, negócio, compliance/lei) e **B. Oportunidades de melhoria de SLA** (segurança, disponibilidade, desempenho, tolerância a falhas).

| ID  | Cat. | Risco (descrição)                                        | Causa raiz                                           | SLI/SLO afetado                       |  P |  I |  Nível | Tratamento/Controles (resumo)                                                                                                                    |
| --- | ---- | -------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------- | -: | -: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| R1  | A    | **Exposição de dados no SharePoint/Teams** (oversharing) | Permissões frouxas; links públicos                   | Segurança (confidencialidade)         |  3 |  5 | **15** | **Purview Audit** + revisão de permissões; rótulos de sensibilidade; políticas de acesso. ([Microsoft Learn][3])                                 |
| R2  | A    | **Vazamento via Copilots**                               | Configurações inadequadas/uso indevido               | Compliance/Privacidade                |  2 |  4 |      8 | Usar **Microsoft 365 Copilot** com *service boundary* e EDP; respeitar rótulos; desabilitar web search quando necessário. ([Microsoft Learn][4]) |
| R3  | A    | **Sincronização inconsistente SharePoint ⇄ GitHub**      | Perda de eventos; falha de webhook                   | Integridade/Precisão                  |  3 |  4 | **12** | **Microsoft Graph Change Notifications** + *retries/backoff*; job de reconciliação. ([Microsoft Learn][5])                                       |
| R4  | A    | **Throttling/Limites de plataforma**                     | Picos de requests; consultas pesadas                 | Desempenho/Latência                   |  3 |  3 |      9 | Tratar **throttling** do Graph e SharePoint; paginação/indexação. ([Microsoft Learn][6])                                                         |
| R5  | A    | **Listas muito grandes (LVT 5.000)**                     | Crescimento sem planejamento                         | Desempenho/Operabilidade              |  3 |  3 |      9 | Indexar/filtrar/particionar; visões específicas; jobs assíncronos. ([Microsoft Learn][7])                                                        |
| R6  | A    | **Commit direto na `main`/bypass de revisão**            | Falta de proteção de branch                          | Governança/Rastreabilidade            |  3 |  4 | **12** | **Branch protection/rulesets**: revisões, status checks, commits assinados. ([GitHub Docs][8])                                                   |
| R7  | A    | **Segredos expostos no repositório**                     | Erro humano, script temporário                       | Segurança                             |  3 |  5 | **15** | **Secret scanning com Push Protection** + políticas de credenciais. ([GitHub Docs][9])                                                           |
| R8  | A    | **Logs/artefatos indisponíveis p/ auditoria**            | Retenção padrão curta                                | Rastreabilidade/Compliance            |  3 |  3 |      9 | Ampliar **retenção de Actions** (até 400 dias em privados) e exportar logs. ([GitHub Docs][10])                                                  |
| R9  | A    | **Inobservância da LGPD**                                | Coleta/base legal/registro de tratamento inadequados | Compliance (legal)                    |  2 |  5 | **10** | Mapear dados pessoais; princípios da **Lei 13.709/2018**; minimização. ([Planalto][11])                                                          |
| R10 | B    | **Atrasos na replicação (SLO de latência estourado)**    | Fila grande/retentativas                             | Disponibilidade/Latência (TTSync P95) |  3 |  3 |      9 | Telemetria de ponta-a-ponta; backoff; *autoscaling* de runners. (SRE/error budgets). ([sre.google][12])                                          |
| R11 | B    | **Relatórios do Power BI desatualizados**                | Refresh falhou/atrasou                               | *Freshness* do dataset                |  3 |  3 |      9 | Monitorar **refresh** e histórico; alertas/API de refresh. ([Microsoft Learn][13])                                                               |
| R12 | B    | **Indisponibilidade Microsoft 365**                      | Incidentes externos                                  | Disponibilidade da solução            |  2 |  5 | **10** | Acompanhar **Service Health** e registrar janelas de impacto. ([Microsoft Learn][14])                                                            |

> **Legenda – SLOs propostos (exemplos)**
> • **Disponibilidade da pipeline** = execuções Actions com sucesso ÷ execuções esperadas (janela 30 dias). (SRE/error budget). ([sre.google][2])
> • **TTSync P95 (min)** = tempo entre mudança no SharePoint e *commit/PR* no GitHub (P95).
> • **Freshness Power BI (h)** = idade do último refresh por dataset. ([Microsoft Learn][13])
> • **Integridade de auditoria** = % de execuções com logs exportados (Actions + Purview). ([GitHub Docs][10])

---

### A. Riscos ligados ao sistema (técnico, de negócio e de compliance/lei)

1. **Segurança & privacidade**
   *R1/R2/R7/R9* — Mitigações combinam **Purview Audit** (auditoria e eDiscovery), rótulos de sensibilidade, princípio do **menor privilégio**, **Secret Scanning com Push Protection** no GitHub e configuração segura dos Copilots (dados dentro do **Microsoft 365 service boundary** e com **Enterprise Data Protection**; possibilidade de desabilitar *web search* por política). ([Microsoft Learn][3])
   **Base legal**: aderência à **LGPD (Lei 13.709/2018)** e correlatas. ([Planalto][11])

2. **Governança de código e rastreabilidade**
   *R6/R8* — **Branch protection/rulesets** exigindo revisões, *status checks* e commits assinados; retenção ampliada de **Actions artifacts/logs** e exportação periódica; uso do **Audit Log** da organização/enterprise (merge, push, proteção de branch). ([GitHub Docs][8])

3. **Limites e disponibilidade de plataformas**
   *R3/R4/R5/R12* — **Change Notifications** do Graph com *retries/backoff*; tratamento de **throttling**; atenção ao **List View Threshold (5.000)** em listas; monitoramento do **Microsoft 365 Service Health** (incidentes e manutenção). ([Microsoft Learn][5])

---

### B. Oportunidades de melhoria dos SLAs (segurança, disponibilidade, desempenho, tolerância a falhas)

**Como evidenciar transações com sucesso/falha?**

* **GitHub Actions** como fonte de verdade operacional: cada sincronização gera um **workflow run** com status/duração/logs — mensurar taxa de sucesso, falha e *retries*; extrair via **REST API**. ([GitHub Docs][15])
* **GitHub Audit Log**: evidências de governança (proteções de branch, merges, pushes). ([GitHub Docs][16])
* **Purview Audit**: operações em sites/listas SharePoint/Teams (quem alterou o quê/quando). ([Microsoft Learn][3])

**Como evidenciar disponibilidade e incidentes?**

* Definir **SLO de disponibilidade** da pipeline (ex.: 99,5%/30 dias) e acompanhar **error budget**/**burn rate** para pausa de mudanças quando necessário. ([sre.google][12])
* Registrar indisponibilidades usando o **Microsoft 365 Service Health** e sua *issue history* (janela de 7–30 dias). ([Microsoft Learn][14])

**Como evidenciar desempenho e *freshness* dos relatórios?**

* Monitorar **refresh** no **Power BI Service** (histórico de execução e tentativas automáticas) e alertar quando *freshness* > N horas; acionar refresh via **API** quando necessário. ([Microsoft Learn][13])

**Como aumentar tolerância a falhas?**

* **Idempotência** (chaves naturais por item/versão), *dead-letter queue* e **reexecução** de *workflow runs* via API para falhas transitórias. ([GitHub Docs][15])
* Estratégias anti-**throttling** (paginação/backoff/exponencial + consultas filtradas). ([Microsoft Learn][6])

---

## Conclusão

A análise, ancorada em **ISO 31000** e **NIST SP 800-30**, mostra que os riscos mais críticos para o cenário **SharePoint ⇄ GitHub** envolvem **confidencialidade** (oversharing/segredos), **governança** (proteção de branches e trilhas de auditoria), e **limitações de plataforma** (throttling/LVT). As oportunidades mapeadas permitem **elevar os SLAs** com métricas objetivas (SLIs de disponibilidade, latência ponta-a-ponta e *freshness*), **evidências auditáveis** (Purview + Audit Log do GitHub + Actions) e **respostas operacionais** (error budgets e reprocessos automatizados). Ao adotar esses controles e medições — sem “construir IA do zero”, apenas **configurando com segurança** os Copilots e serviços nativos — reduzimos o risco residual e criamos base mensurável para melhoria contínua do portfólio do Metrô. ([ISO][1])

> **Fontes chave citadas:** ISO 31000; NIST SP 800-30; SRE (SLI/SLO/error budget); Microsoft Graph Change Notifications; SharePoint LVT 5.000 & throttling; Microsoft 365 Service Health; Purview Audit; GitHub branch protection, secret scanning *push protection* e retenção de Actions; Power BI refresh/history; LGPD. ([ISO][1])



### Matriz de Riscos
_(Insira aqui uma tabela com probabilidade × impacto dos riscos identificados.)_

### Riscos ligados ao sistema
_(Liste vulnerabilidades técnicas, de negócio ou de conformidade legal observadas no sistema.)_

### Oportunidades de melhoria dos SLAs
_(Descreva possibilidades de aprimorar níveis de serviço, incluindo segurança, disponibilidade, desempenho e tolerância a falhas.)_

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
[x]: https://www.iso.org/standard/65694.html "ISO 31000:2018 - Risk management — Guidelines"
[x]: https://sre.google/sre-book/service-level-objectives/ "Defining slo: service level objective meaning"
[x]: https://learn.microsoft.com/en-us/purview/audit-search "Search the audit log"
[x]: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy "Data, Privacy, and Security for Microsoft 365 Copilot"
[x]: https://learn.microsoft.com/en-us/graph/change-notifications-overview "Set up notifications for changes in resource data"
[x]: https://learn.microsoft.com/en-us/graph/throttling "Microsoft Graph throttling guidance"
[x]: https://learn.microsoft.com/en-us/troubleshoot/sharepoint/lists-and-libraries/items-exceeds-list-view-threshold "The number of items in this list exceeds the list view threshold"
[x]: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule "Managing a branch protection rule"
[x]: https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection "About push protection"
[x]: https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization "Configuring the retention period for GitHub Actions artifacts ..."
[x]: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm "L13709 - Planalto"
[x]: https://sre.google/workbook/implementing-slos/ "Chapter 2 - Implementing SLOs"
[x]: https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data "Data refresh in Power BI"
[x]: https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health?view=o365-worldwide&utm_source=chatgpt.com "How to check Microsoft 365 service health"
[x]: https://docs.github.com/rest/actions/workflow-runs "REST API endpoints for workflow runs"
[x]: https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization "Audit log events for your organization - GitHub Docs"
