
# Casos de Teste — Bloom

## Controle dos resultados

Os registros individuais representam a especificação
original dos casos de teste.

Os resultados oficiais e atualizados da execução
estão consolidados na seção 15 do
[Plano de Testes](plano-de-testes.md).

Os status anteriores devem ser interpretados
conforme o relatório consolidado.
## CT01 — Identificação com nome válido

- Módulo: Meu dia
- Status: Draft
- Requisitos: RF01, RN07
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: Partição de Equivalência
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Nome da usuária ainda não registrado.
- Armazenamento local disponível.

### Passos (Steps)

1. Acessar a página Meu dia.
2. Inserir o nome definido na massa de dados.
3. Acionar o botão Começar.
4. Observar a saudação apresentada.

### Massa de dados

| Campo | Valor |
|---|---|
| Nome | Ana |

### Resultado esperado

O sistema aceita o nome e apresenta o painel
com uma saudação personalizada.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT02 — Identificação com nome abaixo do limite

- Módulo: Meu dia
- Status: Draft
- Requisitos: RF01, RN07
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: BVA de dois valores
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Nome da usuária ainda não registrado.

### Passos (Steps)

1. Acessar a página Meu dia.
2. Inserir o nome definido na massa de dados.
3. Acionar o botão Começar.
4. Observar o comportamento do sistema.

### Massa de dados

| Campo | Valor |
|---|---|
| Nome | A |
| Quantidade de caracteres | 1 |

### Resultado esperado

O sistema rejeita o nome, apresenta uma mensagem
de validação e não realiza o cadastro.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT03 — Identificação com nome no limite válido

- Módulo: Meu dia
- Requisitos: RF01, RN07
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: BVA de dois valores
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Nome da usuária ainda não registrado.

### Passos

1. Acessar Meu dia.
2. Preencher o campo de nome.
3. Acionar o botão Começar.
4. Observar o painel.

### Massa de dados

Nome: Li
Quantidade de caracteres: 2

### Resultado esperado

O sistema aceita o nome e apresenta a saudação personalizada.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT10 — Cadastro de hábito válido

- Módulo: Hábitos
- Requisitos: RF02, RN01
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: Partição de Equivalência
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Armazenamento local disponível.

### Passos

1. Acessar a página Hábitos.
2. Preencher o nome do hábito.
3. Selecionar a categoria.
4. Preencher a versão mínima.
5. Acionar o botão de cadastro.
6. Verificar a lista de hábitos.

### Massa de dados

| Campo | Valor |
|---|---|
| Nome | Estudar por 1 hora |
| Categoria | Estudos |
| Versão mínima | Estudar por 10 minutos |

### Resultado esperado

O hábito é cadastrado e apresentado na lista com os dados informados.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT11 — Cadastro de hábito abaixo do limite

- Módulo: Hábitos
- Requisitos: RF02, RN01
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: BVA de dois valores
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Formulário de cadastro acessível.

### Passos

1. Acessar Hábitos.
2. Preencher o nome.
3. Selecionar a categoria.
4. Acionar o botão de cadastro.
5. Observar o resultado.

### Massa de dados

| Campo | Valor |
|---|---|
| Nome | A |
| Categoria | Estudos |
| Versão mínima | Vazio |

### Resultado esperado

O sistema rejeita o cadastro e informa que o nome é inválido.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT12 — Cadastro de hábito no limite válido

- Módulo: Hábitos
- Requisitos: RF02, RN01
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: BVA de dois valores
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Formulário de cadastro acessível.

### Passos

1. Acessar Hábitos.
2. Preencher o nome.
3. Selecionar a categoria.
4. Acionar o botão de cadastro.
5. Verificar a lista.

### Massa de dados

| Campo | Valor |
|---|---|
| Nome | Ler |
| Nome utilizado no limite | Li |
| Categoria | Estudos |
| Versão mínima | Vazio |

Utilizar Li como entrada deste teste.

### Resultado esperado

O sistema aceita o nome com dois caracteres e cadastra o hábito.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT26 — Persistência dos hábitos

- Módulo: Hábitos e armazenamento
- Requisitos: RNF03, RN11
- Tipo: Não funcional
- Abordagem: Grey-Box
- Técnica: Teste de persistência
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Armazenamento local disponível.

### Passos

1. Acessar Hábitos.
2. Cadastrar o hábito da massa de dados.
3. Abrir as ferramentas do desenvolvedor.
4. Acessar Application ou Aplicativo.
5. Selecionar Local Storage.
6. Selecionar a origem da aplicação.
7. Localizar a chave bloom_habitos.
8. Verificar os dados armazenados.
9. Recarregar a página.
10. Verificar a lista de hábitos.

### Massa de dados

Nome: Ler um livro
Categoria: Estudos
Versão mínima: Ler uma página

### Resultado esperado

O hábito está presente no armazenamento local e permanece
disponível após recarregar a página.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT27 — Adaptação à energia baixa

- Módulo: Meu dia e Hábitos
- Requisitos: RF07, RN03
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: Tabela de decisão
- Prioridade: Alta

### Pré-condições

- Hábito cadastrado com versão mínima.
- Hábito ainda não concluído no dia.

### Passos

1. Acessar Meu dia.
2. Selecionar energia baixa.
3. Localizar o hábito cadastrado.
4. Observar o texto principal apresentado.

### Massa de dados

| Campo | Valor |
|---|---|
| Hábito | Estudar por 1 hora |
| Versão mínima | Estudar por 10 minutos |
| Energia | Baixa |

### Resultado esperado

O sistema apresenta Estudar por 10 minutos como versão principal.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT36 — Jardim com todos os hábitos concluídos

- Módulo: Meu dia
- Requisitos: RF12, RF18, RN13, RN19
- Tipo: Funcional
- Abordagem: Black-Box
- Prioridade: Alta

### Pré-condições

- Exatamente três hábitos cadastrados.
- Todos os hábitos pendentes no dia atual.

### Passos

1. Acessar Meu dia.
2. Concluir o primeiro hábito.
3. Concluir o segundo hábito.
4. Concluir o terceiro hábito.
5. Observar o indicador de progresso.
6. Observar o jardim virtual.

### Massa de dados

- Estudar.
- Ler.
- Organizar o quarto.

### Resultado esperado

O progresso diário apresenta 100%.
O jardim apresenta três plantas floridas.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT38 — Cadastro de meta válida

- Módulo: Metas
- Requisitos: RF09, RN08, RN18
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: Partição de Equivalência
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Armazenamento local disponível.

### Passos

1. Acessar Metas.
2. Preencher o título.
3. Preencher a descrição.
4. Selecionar a data-alvo.
5. Selecionar o andamento.
6. Acionar o botão de cadastro.
7. Verificar a lista de metas.

### Massa de dados

| Campo | Valor |
|---|---|
| Título | Finalizar projeto |
| Descrição | Concluir documentação |
| Data-alvo | Amanhã |
| Andamento | 25% |

### Resultado esperado

A meta aparece na lista com os dados informados,
andamento de 25% e situação em andamento.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT52 — Cadastro de registro no diário

- Módulo: Diário
- Requisitos: RF11, RN10, RN16
- Tipo: Funcional
- Abordagem: Black-Box
- Técnica: Partição de Equivalência
- Prioridade: Alta

### Pré-condições

- Aplicação disponível.
- Armazenamento local disponível.

### Passos

1. Acessar Diário.
2. Selecionar a data.
3. Selecionar o humor.
4. Preencher o texto.
5. Acionar o botão de salvamento.
6. Verificar o histórico.

### Massa de dados

| Campo | Valor |
|---|---|
| Data | Hoje |
| Humor | Leve |
| Texto | Hoje consegui estudar. |

### Resultado esperado

O registro aparece no histórico com a data,
o humor e o texto informados.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT68 — Responsividade

- Módulo: Interface
- Requisitos: RNF01, UI06
- Tipo: Não funcional
- Abordagem: Black-Box
- Prioridade: Alta

### Pré-condições

- Aplicação disponível no Chrome.

### Passos

1. Abrir a aplicação.
2. Pressionar F12.
3. Ativar o modo de dispositivos.
4. Configurar uma largura da massa de dados.
5. Navegar pelas páginas principais.
6. Verificar os formulários e componentes.
7. Repetir para as demais larguras.

### Massa de dados

- Celular: 360 px.
- Tablet: 768 px.
- Computador: 1280 px.

### Resultado esperado

Os componentes se adaptam às larguras testadas,
sem sobreposição ou rolagem horizontal indevida.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT72 — Caminhos condicionais da versão mínima

- Módulo: Regras de negócio
- Arquivo: js/dados.js
- Função analisada: usarVersaoMinima
- Requisitos: RF07, RN03
- Tipo: Funcional
- Abordagem: White-Box
- Prioridade: Alta

### Pré-condições

- Código-fonte disponível.
- Aplicação aberta no navegador.
- Função disponível para execução no ambiente de teste.

### Passos

1. Inspecionar a condição interna da função.
2. Identificar os caminhos verdadeiro e falso.
3. Preparar um hábito com versão mínima.
4. Preparar um hábito sem versão mínima.
5. Executar a função para cada combinação.
6. Comparar os retornos com os valores esperados.

### Massa de dados

| Energia | Versão mínima | Retorno esperado |
|---|---|---|
| Baixa | Preenchida | true |
| Baixa | Vazia | false |
| Média | Preenchida | false |
| Alta | Preenchida | false |

### Resultado esperado

A função retorna verdadeiro somente quando a energia
é baixa e existe uma versão mínima válida.

Os caminhos verdadeiro e falso devem ser exercitados.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —

---

## CT73 — Tratamento de falha no armazenamento

- Módulo: Armazenamento
- Arquivos: js/storage.js e js/dados.js
- Requisitos: RNF11
- Tipo: Não funcional
- Abordagem: White-Box
- Prioridade: Alta

### Pré-condições

- Ambiente local de teste.
- Código-fonte disponível.
- Nenhum dado pessoal importante no ambiente.

### Passos

1. Inspecionar a função de salvamento.
2. Identificar o caminho de sucesso.
3. Identificar o tratamento de exceções.
4. Executar uma gravação normal.
5. Simular uma exceção na operação de gravação.
6. Verificar o retorno da função.
7. Verificar o retorno da operação de cadastro.
8. Restaurar o comportamento original do armazenamento.

### Massa de dados

- Cenário A: armazenamento disponível.
- Cenário B: exceção simulada durante a gravação.

### Resultado esperado

No cenário A, a gravação retorna sucesso.

No cenário B, a função de armazenamento retorna false
e a operação de cadastro não informa sucesso indevidamente.

### Registro de execução

- Resultado obtido: Não executado.
- Status: Draft.
- Data: —
- Evidência: —
- Defeito relacionado: —
