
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

## 5. Atualização final — 01/12/2026

Foram realizadas correções relacionadas ao tratamento
dos retornos das operações de armazenamento.

As funcionalidades principais foram submetidas a testes
manuais no ambiente publicado.

### BUG-001

- Situação: Correções parciais aplicadas.
- Funcionamento normal: Validado nos cenários executados.
- Simulação de falha de armazenamento: Pendente.
- Limitação: A exclusão de hábitos envolve múltiplas
  operações de armazenamento.

### BUG-002

- Situação: Documentação corrigida.
- Validação parcial: Jardim apresentado com uma flor
  para um hábito concluído e progresso de 100%.
- Evidência: [Jardim virtual](evidencias/05-jardim-100-porcento.png).

Os cenários não executados permanecem registrados como
pendentes, sem atribuição de resultados fictícios.

## 6. Retestes e validação complementar

Data: 01/12/2026.

### BUG-001

- Reteste: CT73.
- Resultado: Pass.
- Gravação normal: aprovada.
- Tratamento da exceção simulada: aprovado.
- Tratamento da falha no cadastro: aprovado.
- Situação: correção confirmada no fluxo testado.
- Limitação: demais operações não submetidas
  à simulação de falha.
- Evidência: [CT73](evidencias/CT73-falha-armazenamento.png).

### BUG-002

- Retestes: CT33, CT34, CT35, CT36 e CT71.
- Resultado: Pass.
- Situação: documentação corrigida e regra
  de limite de plantas validada nos cenários executados.

Esta seção atualiza as situações registradas
nas seções anteriores.
