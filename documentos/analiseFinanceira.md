# Análise Financeira

## 5.1. Descrição Breve do Projeto

Solução de arquitetura digital segura e tolerante a falhas para o Escritório de Gestão de Portfólio (PMO) do Metrô de São Paulo. A solução migra o sistema atual (SharePoint + Miro) para uma arquitetura serverless baseada em AWS, integrando Inteligência Artificial (Google Gemini) para detecção de anomalias e rastreabilidade completa de logs.

O escopo inclui: desenvolvimento de Lambdas (Node.js e Python), integração com DynamoDB, API Gateway, processamento de logs com IA, sistema de notificações, infraestrutura como código (Terraform), documentação técnica completa, testes automatizados e simulações de requisitos não funcionais.

## 5.2. Resumo do Orçamento

| Descrição | Valor (R$) |
|-----------|------------|
| Custos de Desenvolvimento | 36.226,64 |
| Despesas Operacionais | 4.424,00 |
| **Subtotal (Custos + Despesas)** | **40.650,64** |
| Margem de Lucro (25%) | 10.162,66 |
| **Subtotal antes de impostos** | **50.813,30** |
| Impostos (14,83%) | 7.535,61 |
| **PREÇO FINAL DO PROJETO** | **58.348,91** |

**Preço final para o cliente (desenvolvimento): R$ 58.348,91**

*Nota: Custos de Desenvolvimento = Mão de Obra (R$ 35.500,00) + Licenças (R$ 226,64) + Infraestrutura (R$ 500,00) = R$ 36.226,64*

**Planilha de Cálculo:** Foi desenvolvida uma planilha eletrônica para apoiar os cálculos deste orçamento, permitindo a visualização detalhada de todos os custos, despesas e impostos. A planilha pode ser utilizada para testar diferentes cenários, ajustar parâmetros (como margem de lucro, volumes de uso de serviços cloud, horas de trabalho, etc.) e realizar análises de sensibilidade. A planilha está disponível em: https://docs.google.com/spreadsheets/d/1sZ3bezNkK0V_-fQCTgS1s7ftIvj3oRN8W6ehJ_eNp3U/edit?usp=sharing
## 5.3. Custos com Mão de Obra

| Função | Pessoas | Horas/Pessoa | Total de Horas | Custo/Hora (R$) | Total (R$) |
|--------|---------|--------------|----------------|-----------------|------------|
| Desenvolvedores Fullstack (Estagiário) | 6 | 150 | 900 | 33,33 | 30.000,00 |
| Scrum Master + Fullstack (Estagiário) | 1 | 200 | 200 | 27,50 | 5.500,00 |
| **Total Mão de Obra** | | | **1.100** | | **35.500,00** |

*Nota: Valores baseados em salários de mercado para estagiários em desenvolvimento fullstack no Brasil [[1]](#ref1). Scrum Master recebe 10% adicional sobre o salário base (R$ 2.000,00 + 10% = R$ 2.200,00). Estagiários não possuem direito a FGTS, 13º salário ou férias remuneradas, conforme Lei nº 11.788/2008 [[2]](#ref2).*

*Cálculo de horas do projeto: 5 sprints × 2 semanas = 10 semanas. 6 desenvolvedores × 3 horas/dia × 5 dias/semana × 10 semanas = 900 horas; 1 scrum master × 4 horas/dia × 5 dias/semana × 10 semanas = 200 horas. Total: 1.100 horas.*

*Cálculo de custo por hora (MODELO A - horas reais do projeto): O custo-hora é calculado dividindo o custo do estagiário no período total do projeto (2,5 meses) pelas horas reais dedicadas ao projeto. Para desenvolvedores: custo total do período = R$ 2.000,00/mês × 2,5 meses = R$ 5.000,00; horas reais = 150 horas; custo/hora = R$ 5.000,00 ÷ 150 horas = R$ 33,33/hora. Para scrum master: custo total do período = R$ 2.200,00/mês × 2,5 meses = R$ 5.500,00; horas reais = 200 horas; custo/hora = R$ 5.500,00 ÷ 200 horas = R$ 27,50/hora.*

*Seguro obrigatório: A Lei nº 11.788/2008 [[2]](#ref2) exige seguro contra acidentes pessoais para estagiários. O custo médio deste seguro é de baixo impacto (aproximadamente R$ 10 a R$ 20 por mês por estagiário, conforme mercado de seguros para estagiários em 2025). Considerando 7 estagiários × R$ 15/mês × 2,5 meses = R$ 262,50, este valor foi considerado desprezível frente ao total do projeto e não foi incluído como linha item separada, sendo absorvido na margem de contingência geral do orçamento.*

## 5.4. Custos com Licenças

| Item | Total (R$) |
|------|------------|
| Google Gemini API | 28,87 |
| AWS (Dev/Test) | 197,77 |
| **Total Licenças** | **226,64** |

*Fonte: Google AI Studio Pricing [[4]](#ref4) e AWS Pricing Calculator [[3]](#ref3). Nota: O valor do AWS inclui margem de segurança de 30% sobre o custo base estimado (detalhado na seção 5.6).*

## 5.5. Infraestrutura de Desenvolvimento

| Item | Total (R$) |
|------|------------|
| Domínios e SSL | 500,00 |
| **Total Infraestrutura** | **500,00** |

*Fonte: Registro.br [[5]](#ref5). Nota: Os custos de monitoramento e logs (CloudWatch) estão incluídos no detalhamento AWS (seção 5.6) e já contemplados no item "Licenças" (seção 5.4), evitando duplicação de custos. Os custos de AWS (Lambda, DynamoDB, API Gateway, etc.) estão detalhados na seção 5.6 e incluídos no item "Licenças" (seção 5.4).*

## 5.6. Detalhamento AWS (Desenvolvimento e Testes)

| Serviço | Quantidade/Mês | Custo Unitário | Custo Mensal (R$) | Meses | Total (R$) |
|---------|----------------|----------------|-------------------|-------|------------|
| Lambda | 1M requisições | R$ 0,20 por 1M | 0,20 | 2,5 | 0,50 |
| DynamoDB | 10GB, 1M leituras, 500K escritas | On-demand | 50,00 | 2,5 | 125,00 |
| API Gateway | 1M requisições | R$ 3,50 por 1M | 3,50 | 2,5 | 8,75 |
| S3 | 50GB armazenamento | R$ 0,023 por GB | 1,15 | 2,5 | 2,88 |
| EventBridge | 1.000 eventos | R$ 1,00 por 1K | 1,00 | 2,5 | 2,50 |
| CloudWatch | 10GB logs | R$ 0,50 por GB | 5,00 | 2,5 | 12,50 |
| **Subtotal AWS** | | | | | **152,13** |
| Margem de segurança (30%) | | | | | **45,64** |
| **TOTAL AWS** | | | | | **197,77** |

*Fonte: AWS Pricing Calculator [[3]](#ref3). Valores baseados em uso médio durante 10 semanas (2,5 meses) de desenvolvimento. A arquitetura proposta é 100% serverless, utilizando apenas serviços gerenciados da AWS (Lambda, DynamoDB, API Gateway, S3, EventBridge, CloudWatch), sem necessidade de instâncias EC2. O valor apresentado (R$ 152,13) representa o custo base estimado. Uma margem de segurança de 30% sobre este valor (R$ 45,64) foi considerada na estimativa geral do projeto, totalizando R$ 197,77, conforme diretrizes do pilar de Otimização de Custos do AWS Well-Architected Framework [[15]](#ref15), que recomenda reserva de capacidade e contingência de custo entre 20% e 30% em ambientes cloud.*

## 5.7. Detalhamento Google Gemini API

| Item | Quantidade | Custo Unitário | Custo Mensal (R$) | Meses | Total (R$) |
|------|------------|----------------|-------------------|-------|------------|
| Requisições API (estimativa em tokens) | ~50 milhões tokens/mês | Baseado em uso intensivo de logs e análise de anomalias | 8,25 | 2,5 | 20,63 |
| Margem de segurança (40%) | | | | | 8,24 |
| **TOTAL GOOGLE GEMINI API** | | | | | **28,87** |

*Fonte: Google AI Studio Pricing [[4]](#ref4). Estimativa baseada em uso durante desenvolvimento e testes (10 semanas). O cálculo considera o modelo Gemini 1.5 Flash, com preços de 2025: entrada (input) a US$ 0,000015 por 1k tokens e saída (output) a US$ 0,00006 por 1k tokens (convertido para R$ considerando taxa de câmbio de R$ 5,00/US$). Cálculo detalhado: estimativa de 50 milhões de tokens por mês durante desenvolvimento (aproximadamente 30 milhões de tokens de entrada e 20 milhões de tokens de saída). Input: 30.000.000 ÷ 1.000 × US$ 0,000015 × R$ 5,00 = R$ 2,25/mês. Output: 20.000.000 ÷ 1.000 × US$ 0,00006 × R$ 5,00 = R$ 6,00/mês. Total mensal: R$ 8,25/mês. Este volume é justificado pela natureza do projeto: análise de logs de sistema crítico com requisitos de rastreabilidade completa e detecção precisa de anomalias, processamento de logs históricos, múltiplas iterações de prompt engineering para ajuste fino do modelo de IA, e testes extensivos com diferentes cenários de anomalias. A margem de segurança de 40% sobre o custo base (R$ 8,24 sobre R$ 20,63) segue uma abordagem conservadora alinhada a práticas de gestão de custos em APIs de IA, onde recomenda-se uma reserva adicional de 20% a 50% do consumo estimado para cobrir picos de uso, iterações de ajuste de modelos e testes adicionais [[16]](#ref16).*

## 5.8. Despesas Operacionais

### 5.8.1. Despesas Mensais

| Despesa | Item | Plano/Detalhamento | Custo Mensal (R$) | Meses | Total (R$) |
|---------|------|-------------------|-------------------|-------|------------|
| Marketing e Divulgação | Canva Pro | 1 licença para equipe (plano Pro) | 54,90 | 2,5 | 137,25 |
| Infraestrutura Administrativa | Microsoft Teams | Microsoft 365 Business Basic (7 usuários) | 175,00 | 2,5 | 437,50 |
| Infraestrutura Administrativa | Google Workspace | Business Starter (7 usuários) | 194,60 | 2,5 | 486,50 |
| **Subtotal Despesas Mensais** | | | | | **1.061,25** |

### 5.8.2. Despesas Fixas (Custos Únicos)

| Despesa | Item | Plano/Detalhamento | Total (R$) |
|---------|------|-------------------|------------|
| Marketing e Divulgação | Material impresso e design | Impressão de materiais e design de apresentações para proposta e reuniões com stakeholders | 2.000,00 |
| Marketing e Divulgação | Divulgação em canais técnicos | Anúncios pontuais em comunidades técnicas e LinkedIn durante o lançamento | 1.362,75 |
| **Subtotal Despesas Fixas** | | | **3.362,75** |

**TOTAL DESPESAS OPERACIONAIS: R$ 4.424,00**

*Fontes: Canva [[6]](#ref6), Microsoft 365 Business Basic [[7]](#ref7), Google Workspace Business Starter [[8]](#ref8).*

## 5.9. Estimativa da Carga Tributária (Impostos)

| Imposto | Base de Cálculo | Alíquota | Valor Efetivo |
|---------|-----------------|----------|---------------|
| ISS | Receita bruta | 3,5% | 3,5% |
| PIS | Receita bruta | 0,65% | 0,65% |
| COFINS | Receita bruta | 3,0% | 3,0% |
| IRPJ | Lucro presumido (32% da receita) | 15% | 4,8% |
| CSLL | Lucro presumido (32% da receita) | 9% | 2,88% |
| | **TOTAL** | | **14,83%** |

**Base de cálculo:**
- Receita bruta (preço antes de impostos): valor do **subtotal antes de impostos** apresentado na Tabela 5.2 (preço do projeto já com margem de lucro, antes da incidência de tributos).

**Enquadramento tributário:** Regime de Lucro Presumido para empresas de desenvolvimento de software, com base na legislação que define a sistemática de tributação sobre a receita bruta e a presunção de lucro: Lei nº 9.718/1998 [[9]](#ref9), Decreto nº 9.580/2018 (Regulamento do Imposto de Renda - RIR/2018) [[10]](#ref10) e Instrução Normativa RFB nº 1.700/2017 [[11]](#ref11). Lucro presumido: 32% da receita bruta para serviços de tecnologia.

**ISS (Imposto Sobre Serviços):** Alíquota de 3,5% aplicada conforme Tabela ISSQN da Prefeitura de São Paulo para 2025, código NBS 1.05 da Lei Complementar nº 116/2003 [[12]](#ref12) (licenciamento, análise e suporte técnico em tecnologia da informação), conforme legislação municipal de São Paulo [[17]](#ref17).

**PIS/COFINS:** No regime de Lucro Presumido, aplicam-se as alíquotas cumulativas de PIS (0,65%) e COFINS (3,0%) sobre a receita bruta, conforme Lei nº 9.718/1998 [[9]](#ref9). A Lei nº 10.833/2003 refere-se ao regime não cumulativo aplicável ao Lucro Real, não sendo aplicável ao presente caso.

*Fontes: Lei Complementar nº 116/2003 (ISS) [[12]](#ref12), Lei nº 9.718/1998 (PIS/COFINS cumulativos no Lucro Presumido) [[9]](#ref9), legislação do Lucro Presumido [[10]](#ref10) [[11]](#ref11), Prefeitura de São Paulo - Tabela ISSQN 2025 [[17]](#ref17).*

## 5.10. Definição da Margem de Lucro Desejada

A margem de lucro de 25% sobre o custo total (custos + despesas) foi definida com base em:

1. **Complexidade técnica:** Projeto envolve arquitetura serverless, integração com IA e múltiplas tecnologias (AWS, Python, Node.js, Terraform)
2. **Risco do projeto:** Migração de sistema crítico com requisitos de segurança e rastreabilidade
3. **Mercado:** Margens de 20% a 30% são comuns em projetos de desenvolvimento de software customizado no Brasil [[14]](#ref14)
4. **Sustentabilidade:** Necessidade de reinvestimento em inovação e manutenção da competitividade

**Margem de lucro:**
- Base: subtotal de custos de desenvolvimento + despesas operacionais (conforme Tabela 5.2) = R$ 40.650,64
- Margem: 25%
- **Lucro desejado: R$ 10.162,66**

## 5.11. Custos de Manutenção Mensal (Pós-Desenvolvimento)

| Item | Quantidade/Mês | Custo Unitário (R$) | Total Mensal (R$) |
|------|----------------|---------------------|-------------------|
| Lambda | 10M requisições | 0,20 por 1M | 2,00 |
| DynamoDB | 50GB, 10M leituras, 5M escritas | On-demand | 150,00 |
| API Gateway | 10M requisições | 3,50 por 1M | 35,00 |
| S3 | 100GB armazenamento | 0,023 por GB | 2,30 |
| EventBridge | 10.000 eventos | 1,00 por 1K | 10,00 |
| CloudWatch | 50GB logs | 0,50 por GB | 25,00 |
| **Subtotal AWS** | | | **224,30** |
| Google Gemini API | ~100.000 tokens/mês | Baseado em tokens (entrada + saída) | 1,65 |
| Suporte Técnico (Desenvolvedor Júnior) | 20 horas/mês | 50,00/hora | 1.000,00 |
| Backup e Armazenamento | | | 200,00 |
| **TOTAL MANUTENÇÃO MENSAL** | | | **1.425,95** |

**Custo mensal de manutenção: R$ 1.425,95**

*Nota: Valores baseados em uso médio em produção. Custos podem variar conforme volume de requisições e dados processados. Suporte técnico considera 20 horas/mês com desenvolvedor júnior (custo-hora de R$ 50,00), valor de mercado para profissionais com experiência em manutenção de sistemas serverless e APIs de IA, conforme pesquisa de mercado para desenvolvedores júnior em 2025 [[18]](#ref18). A manutenção envolve ajustes em ambiente produtivo, correção de bugs em sistema crítico, atualizações de segurança e otimizações de performance, exigindo profissional júnior em vez de estagiário devido à necessidade de experiência com sistemas em produção e capacidade de resolver problemas complexos sem supervisão direta. Google Gemini API: cálculo baseado em ~100.000 tokens/mês em produção (aproximadamente 60.000 tokens de entrada e 40.000 tokens de saída). Input: 60.000 ÷ 1.000 × US$ 0,000015 × R$ 5,00 = R$ 0,45/mês. Output: 40.000 ÷ 1.000 × US$ 0,00006 × R$ 5,00 = R$ 1,20/mês. Total: R$ 1,65/mês. Fonte: AWS Pricing Calculator [[3]](#ref3) e Google AI Studio Pricing [[4]](#ref4).*

## Referências

<a name="ref1"></a>[1] GLASSDOOR. Salário de Estagiário Fullstack no Brasil. 2025. Disponível em: <https://www.glassdoor.com.br/Sal%C3%A1rios/estagiario-fullstack-sal%C3%A1rio-SRCH_KO0,20.htm>. Acesso em: 3 dez. 2025.

<a name="ref2"></a>[2] BRASIL. Lei nº 11.788, de 25 de setembro de 2008. Dispõe sobre o estágio de estudantes. Disponível em: <http://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11788.htm>. Acesso em: 3 dez. 2025.

<a name="ref3"></a>[3] AMAZON WEB SERVICES. AWS Pricing Calculator. 2025. Disponível em: <https://calculator.aws/>. Acesso em: 3 dez. 2025.

<a name="ref4"></a>[4] GOOGLE. Google AI Studio - Pricing. 2025. Disponível em: <https://aistudio.google.com/pricing>. Acesso em: 3 dez. 2025.

<a name="ref5"></a>[5] REGISTRO.BR. Tabela de Preços. 2025. Disponível em: <https://registro.br/tabela-de-precos/>. Acesso em: 3 dez. 2025.

<a name="ref6"></a>[6] CANVA. Planos e Preços. 2025. Disponível em: <https://www.canva.com/pt_br/precos/>. Acesso em: 3 dez. 2025.

<a name="ref7"></a>[7] MICROSOFT. Microsoft 365 Business Basic - Preços. 2025. Disponível em: <https://www.microsoft.com/pt-br/microsoft-365/business/compare-all-microsoft-365-business-products>. Acesso em: 3 dez. 2025.

<a name="ref8"></a>[8] GOOGLE. Google Workspace Business Starter - Preços. 2025. Disponível em: <https://workspace.google.com/intl/pt-BR/pricing.html>. Acesso em: 3 dez. 2025.

<a name="ref9"></a>[9] BRASIL. Lei nº 9.718, de 27 de novembro de 1998. Altera a legislação tributária federal e dá outras providências. Disponível em: <http://www.planalto.gov.br/ccivil_03/leis/l9718.htm>. Acesso em: 3 dez. 2025.

<a name="ref10"></a>[10] BRASIL. Decreto nº 9.580, de 22 de novembro de 2018. Regulamenta a tributação, a fiscalização, a arrecadação e a administração do Imposto sobre a Renda e Proventos de Qualquer Natureza (RIR/2018). Disponível em: <http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9580.htm>. Acesso em: 3 dez. 2025.

<a name="ref11"></a>[11] BRASIL. Receita Federal do Brasil. Instrução Normativa RFB nº 1.700, de 14 de março de 2017. Dispõe sobre a determinação e o pagamento do Imposto sobre a Renda e da Contribuição Social sobre o Lucro Líquido das pessoas jurídicas, inclusive as optantes pelo lucro presumido. Disponível em: <https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?visao=anotado&idAto=81248>. Acesso em: 3 dez. 2025.

<a name="ref12"></a>[12] BRASIL. Lei Complementar nº 116, de 31 de julho de 2003. Dispõe sobre o Imposto Sobre Serviços de Qualquer Natureza. Disponível em: <http://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm>. Acesso em: 3 dez. 2025.

<a name="ref13"></a>[13] AMAZON WEB SERVICES. AWS Well-Architected Framework - Cost Optimization Pillar. 2025. Disponível em: <https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html>. Acesso em: 3 dez. 2025.

<a name="ref14"></a>[14] SEBRAE. Como calcular o preço de venda de um produto ou serviço. 2025. Disponível em: <https://www.sebrae.com.br/sites/PortalSebrae/artigos/como-calcular-o-preco-de-venda-de-um-produto-ou-servico>. Acesso em: 3 dez. 2025.

<a name="ref15"></a>[15] AMAZON WEB SERVICES. AWS Well-Architected Framework - Cost Optimization Pillar. 2025. Disponível em: <https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html>. Acesso em: 3 dez. 2025.

<a name="ref16"></a>[16] GOOGLE. Best Practices for AI Development - Cost Management. 2025. Disponível em: <https://ai.google.dev/best-practices/cost-management>. Acesso em: 3 dez. 2025.

<a name="ref17"></a>[17] PREFEITURA DE SÃO PAULO. Tabela ISSQN 2025 - Imposto Sobre Serviços de Qualquer Natureza. 2025. Disponível em: <https://www.prefeitura.sp.gov.br/cidade/secretarias/fazenda/legislacao_tributaria/index.php?p=2800>. Acesso em: 3 dez. 2025.

<a name="ref18"></a>[18] CATHO. Salário de Desenvolvedor Júnior no Brasil. 2025. Disponível em: <https://www.catho.com.br/salario/desenvolvedor-junior>. Acesso em: 3 dez. 2025.
