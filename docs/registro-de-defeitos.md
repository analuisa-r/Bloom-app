
# Registro de Defeitos — Bloom

## 1. Objetivo

Documentar os defeitos identificados durante a inspeção
e execução dos testes da aplicação.

## 2. Conceitos

- Error: engano humano durante o desenvolvimento.
- Defect: problema existente no código ou documentação.
- Failure: comportamento incorreto observado na execução.

Um defeito pode existir sem produzir uma falha observável
em todas as condições de execução.

## 3. Defeitos identificados

### BUG-001 — Retorno incorreto em falhas de armazenamento

- Módulo: Armazenamento.
- Requisito relacionado: RNF11.
- Caso de teste relacionado: CT73.
- Gravidade: Alta.
- Identificação: Inspeção estática do código.

#### Descrição

Algumas funções ignoravam o retorno da operação de
salvamento e retornavam sucesso mesmo quando a gravação
poderia ter falhado.

#### Falha potencial

A operação pode informar sucesso sem persistir os dados.

#### Correção aplicada

Alteração das funções para verificar ou propagar
o retorno da operação de armazenamento.

#### Situação

- Correção inicial aplicada.
- Teste de confirmação: Pendente.
- Commit da correção: Preencher.
- Evidência: Pendente.

---

### BUG-002 — Inconsistência na documentação do jardim

- Módulo: Jardim virtual.
- Requisitos relacionados: RF12, RN13.
- Casos relacionados: CT33 a CT37 e CT71.
- Gravidade: Média.
- Identificação: Revisão estática da documentação.

#### Descrição

A documentação anterior descrevia um jardim com quatro
plantas determinadas pelo percentual de conclusão.

A implementação atual utiliza uma planta por hábito,
limitada a doze plantas visíveis.

#### Correção aplicada

Atualização dos requisitos e dos casos de teste
para refletir a regra de negócio atual.

#### Situação

- Documentação atualizada.
- Validação dinâmica: Pendente.
- Commit da correção: Preencher.

## 4. Controle de defeitos

| ID | Gravidade | Situação | Reteste |
|---|---|---|---|
| BUG-001 | Alta | Correção inicial aplicada | Pendente |
| BUG-002 | Média | Documentação atualizada | Pendente |

Novos defeitos deverão ser registrados conforme forem
identificados durante a execução dos testes.
