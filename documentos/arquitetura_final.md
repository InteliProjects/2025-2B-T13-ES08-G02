
<Table>
  <tr>
    <td><a href= "https://www.metro.sp.gov.br/"><img src="img/logo-metrosp.png" alt="Centro Paula Souza" border="0"></td>
    <td>
      <a href= "https://www.inteli.edu.br/"><img src="img/logo-Inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0"></a>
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
Incluir Sumário



# Storytelling de Dados da Arquitetura do Sistema Novo

Este documento consolida a **evolução arquitetural do sistema**, narrando como o projeto evoluiu ao longo das sprints — das motivações iniciais até os resultados medidos.  
O foco é evidenciar o **racional de decisões**, os **Requisitos Não Funcionais (RNFs)** controlados e os **impactos observados** com a nova arquitetura.

> _As evidências podem incluir imagens, vídeos, gráficos, simulações, slides ou outros artefatos multimídia, sempre considerando a audiência técnica e executiva (Inteli e parceiro externo)._  

---

## 1. Business Drivers
_(Apresente o contexto e as motivações de negócio que originaram o projeto e direcionaram a evolução do sistema.)_

- **Cenário do sistema atual:** _(Descreva brevemente o ponto de partida e os desafios enfrentados.)_  
- **Evidências:** _(Inclua prints, diagramas ou dados que ilustrem os desafios de crescimento, escalabilidade ou segurança.)_  
- **Pitch:** _(Resuma como os business drivers justificaram a necessidade de evolução arquitetural.)_

---

## 2. Riscos e Oportunidades como Requisitos Não Funcionais
_(Descreva como os riscos e oportunidades identificados foram transformados em requisitos não funcionais priorizados.)_

- **Principais riscos e oportunidades:** _(Liste e contextualize os RNFs originados dessas análises.)_  
- **Evidências:** _(Inclua visualizações, tabelas ou artefatos de análise de risco.)_  
- **Pitch:** _(Explique como esses fatores estratégicos guiaram as decisões técnicas.)_

---

## 3. Seleção e Foco dos RNFs
_(Mostre o processo de escolha dos RNFs mais críticos e o porquê dessa priorização.)_

- **RNFs selecionados:** _(Descreva os requisitos críticos abordados.)_  
- **Critérios de seleção:** _(Explique as motivações para o foco em determinados RNFs — desempenho, tolerância a falhas, privacidade, etc.)_  
- **Evidências e pitch:** _(Apresente gráficos, métricas iniciais e decisões de foco.)_

---

## 4. Simulação do Sistema Atual
As simulações realizadas podem ser encontradas no repositório do projeto, na pasta `src/simulacoes`, onde estão documentadas detalhadamente nos notebooks Jupyter.

Utilizamos **modelagem de cadeia de Markov** para quantificar o impacto da arquitetura proposta em dois RNFs críticos: **Segurança** e **Rastreabilidade**. As simulações comparam cenários AS IS (atual) vs TO BE (proposto).

### 4.1. RNF Segurança: Detecção de Anomalias por IA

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

| Indicador | AS IS | TO BE | Melhoria |
|-----------|-------|-------|----------|
| **Incidentes confirmados** | 27.3% | 1.6% | **-94.1%** |
| **Operação normal** | 48.2% | 9.0% | -81.3% (IA trabalha mais!) |
| **Análise por IA (monitoramento)** | 4.0% | 76.2% | **+1805%** 🚀 |
| **Alertas gerados** | 20.4% | 13.2% | **-35.3%** |
| **Precisão da detecção** | 12.6% | 39.4% | **+213%** |
| **Recall (sensibilidade)** | 37.2% | 62.0% | **+66.7%** |
| **Taxa de falsos positivos (FPR)** | 8.0% | 3.1% | **-61.3%** |
| **Carga de alertas** | 13.58/1k | 7.93/1k | **-41.6%** |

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

### 4.2. RNF Rastreabilidade: Integridade Documental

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

| Sistema | Estado Final | Probabilidade | Interpretação |
|---------|--------------|---------------|---------------|
| **AS IS** | CI (Falha Total) | **100%** | Sistema converge inevitavelmente para comprometimento |
| **AS IS** | OK (Sucesso) | **0%** | Impossibilidade de manter integridade |
| **TO BE** | OK (Sucesso) | **82.0%** | Alta probabilidade de rastreabilidade garantida |
| **TO BE** | CI (Falha) | **18.0%** | Risco residual minimizado |

**Fluxos principais identificados:**

- **AS IS:** `CR → AM (Acesso Manual) → LOG_SP (Log Parcial) → PI (Perda Parcial) → CI (100%)`
  - Alta vulnerabilidade em AM (80% permanência)
  - PI tem 50% de chance de ir para falha total
  
- **TO BE:** `CR → ING (95%) → VAL (90%) → OK (88%)`
  - Fluxo direto e eficiente para sucesso
  - Mecanismos de recuperação: `AUDIT → REC → OK (85%)`

### Evidências quantitativas:

**Métricas de Rastreabilidade:**

| Métrica | AS IS | TO BE | Melhoria |
|---------|-------|-------|----------|
| **Taxa de Sucesso (OK)** | 0% | 82.0% | **+∞** |
| **Taxa de Falha Total (CI)** | 100% | 18.0% | **-82%** |
| **Docs com Log Imutável** | 0% | 95%+ | **N/A** |
| **Taxa de Recuperação** | 0% | 85% | **N/A** |
| **Passos até Convergência** | ~200 | ~150 | **-25%** |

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

### 4.3. Síntese das Simulações

As duas simulações de RNF demonstram o impacto quantitativo da arquitetura proposta:

| RNF | Métrica-Chave | AS IS | TO BE | Melhoria |
|-----|---------------|-------|-------|----------|
| **Segurança** | Incidentes confirmados | 27.3% | 1.6% | **-94.1%** |
| **Segurança** | Monitoramento ativo (IA) | 4.0% | 76.2% | **+1805%** |
| **Segurança** | Precisão da detecção | 12.6% | 39.4% | **+213%** |
| **Rastreabilidade** | Taxa de sucesso (OK) | 0% | 82.0% | **+∞** |
| **Rastreabilidade** | Taxa de falha total (CI) | 100% | 18.0% | **-82%** |

**Conclusão integrada:** A modelagem de cadeia de Markov provou ser uma ferramenta poderosa para quantificar benefícios arquiteturais. Ambas as simulações convergem para a mesma conclusão: a arquitetura TO BE não apenas melhora o sistema, mas o **transforma fundamentalmente** de um estado de alta vulnerabilidade para um estado de alta resiliência e controle.

---

## 5. Decisões Arquiteturais e Simulação do Novo Sistema
_(Mostre como as decisões arquiteturais foram implementadas e simuladas no novo contexto.)_

- **Táticas e decisões aplicadas:** _(Liste as principais decisões e o racional por trás delas.)_  
- **Evidências:** _(Inclua diagramas atualizados, prints de execução, simulações ou comparativos.)_  
- **Pitch:** _(Explique como as novas táticas se traduziram em ganhos mensuráveis.)_

---

## 6. Medições Finais
_(Apresente os resultados obtidos com o sistema novo, tanto na estrutura quanto no comportamento.)_

- **Medição estrutural (estática):** _(Mostre a organização e desempenho da nova arquitetura.)_  
- **Medição comportamental (dinâmica):** _(Apresente evidências de desempenho, confiabilidade, escalabilidade, etc.)_  
- **Evidências e pitch:** _(Use gráficos e tabelas para evidenciar ganhos concretos.)_

---

## 7. Conclusão – Avaliação dos Resultados
_(Reflita sobre os resultados alcançados e o impacto geral da evolução arquitetural.)_

- **Síntese dos resultados:** _(Resumo dos ganhos e aprendizados obtidos ao longo das sprints.)_  
- **Tradeoffs e lições aprendidas:** _(Descreva as principais concessões e como elas foram gerenciadas.)_  
- **Pitch final:** _(Mensagem de encerramento destacando o valor do sistema evoluído e os próximos passos sugeridos.)_
