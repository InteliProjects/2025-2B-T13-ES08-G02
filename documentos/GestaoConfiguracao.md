# Gestão de Configuração do MetroHub

## 1. Objetivo
Estabelecer convenções claras de versionamento, criação de branches e fluxo de aprovação no GitHub. O documento garante rastreabilidade entre Trello, issues e *pull requests*, minimizando riscos de retrabalho e alinhando o time aos critérios do Escritório de Projetos.

## 2. Convenções de Branch (GitFlow Adaptado)

### 2.1 Branches Principais
- `main`: código pronto para demonstração e releases estáveis. Só recebe merges de `release` ou `hotfix`.
- `develop`: integração contínua das entregas da Sprint corrente. Toda feature nasce a partir desta branch.

### 2.2 Branches de Suporte
- `feature/<slug>`: usada para novas funcionalidades ou ajustes amplos.
- `bugfix/<slug>`: correções menores encontradas durante a Sprint.
- `release/<data>`: congelamento do escopo da Sprint. Serve para estabilização, testes integrados e preparação da demonstração.
- `hotfix/<descricao-curta>`: correções urgentes em produção ou na branch `main`. Deve partir de `main` e voltar para `main` e `develop`.

## 3. Políticas de Versionamento e Merge
- Toda branch de feature/bugfix deve abrir PR contra `develop` com, no mínimo, um revisor que não participou da implementação.
- Merges em `release` exigem checklist de regressão (linters, testes automatizados e atualização de documentação).
- Tags seguem padrão `v<major>.<minor>.<patch>` para entregas oficiais e `sprint<numero>-preview-<data>` para marcos internos.
- Rebases são permitidos apenas antes da abertura do PR. Após revisão, utilizar merge commit para preservar histórico compartilhado.

## 4. Automação e Checklist
- Hooks locais (`pre-commit`) executam linters e testes rápidos. O merge é bloqueado se o hook falhar.
- GitHub Actions (pipeline `ci.yml`) roda testes unitários, valida cobertura mínima e publica artefatos quando a branch é `release/*`.
- Cada PR deve conter:
  1. Link para o card do Trello e/ou issue.
  2. Evidências (prints, logs ou link para documentação) que comprovem o DoD.
  3. Declaração se a mudança exige migração de dados ou ação manual.

## 5. Responsabilidades
- **Owner da branch**: garante que o card esteja atualizado, descreve riscos no PR e solicita revisão.
- **Revisor**: verifica aderência ao DoR/DoD, executa testes locais pertinentes e registra aprovação ou solicitações.
- **Release manager da Sprint** (definido na Planning): conduz criação da branch `release`, consolida changelog e agenda o merge em `main`.

## 6. Tratamento de Conflitos e Hotfixes
- Conflitos devem ser resolvidos pelo autor do PR com apoio do *buddy* indicado. A resolução precisa ser registrada nos comentários do PR.
- Hotfixes só podem ser abertos após registro do incidente e aprovação do professor responsável. Após merge em `main`, a branch deve ser rebaseada com `develop` para manter consistência.

## 7. Auditoria e Evidências
- Toda decisão de configuração (ex.: mudança de fluxo ou de naming) é documentada no card “Governança de Configuração” no Trello e referenciada aqui na subseção correspondente.
- Revisões trimestrais do fluxo são executadas na retrospectiva macro (Sprint 3 e Sprint 5), garantindo aderência contínua às diretrizes.
