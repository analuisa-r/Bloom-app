
# Plano de Testes — Bloom

Versão: 2.2
Projeto: Bloom — Floresça no seu ritmo
Disciplinas: Engenharia de Requisitos e Testes de Software e Coding
Referência metodológica: conteúdos das aulas 4 e 5, fundamentados no ISTQB CTFL.

## 1. Objetivo

Verificar a conformidade da aplicação com os requisitos funcionais,
requisitos não funcionais e regras de negócio documentados.

Identificar defeitos, avaliar a qualidade do software e registrar
os resultados reais da execução dos testes.

## 2. Escopo

Funcionalidades contempladas:

- Identificação da usuária e saudação.
- Registro de energia diária.
- Cadastro, edição e exclusão de hábitos.
- Conclusão e constância dos hábitos.
- Adaptação à energia.
- Jardim virtual.
- Gerenciamento de metas.
- Diário pessoal.
- Navegação entre páginas.
- Persistência dos dados.
- Responsividade.
- Acessibilidade.
- Desempenho.
- Confiabilidade do armazenamento.

Fora do escopo:

- RF15, RF16 e RF17, retirados do escopo desta entrega.
- Autenticação de usuários.
- Sincronização entre dispositivos.
- Banco de dados externo.

## 3. Estratégia e técnicas de teste

### 3.1 Testes funcionais

Verificam o que o sistema faz, considerando as funcionalidades
e regras de negócio especificadas.

Exemplo: cadastrar um hábito com dados válidos.

### 3.2 Testes não funcionais

Verificam os atributos de qualidade da aplicação.

Exemplos: desempenho, responsividade, acessibilidade,
persistência e confiabilidade.

### 3.3 Black-Box (Caixa Preta)

Avaliação do comportamento do sistema por meio das entradas
e saídas, sem considerar sua implementação interna.

Aplicação no Bloom: validação dos formulários de hábitos,
metas e diário pela interface.

### 3.4 White-Box (Caixa Branca)

Avaliação baseada na estrutura interna do código, considerando
instruções, condições e ramificações.

Aplicação no Bloom: testes dos caminhos condicionais das funções
de validação, adaptação à energia e armazenamento.

### 3.5 Grey-Box (Caixa Cinza)

Avaliação realizada com conhecimento parcial da estrutura interna.

Aplicação no Bloom: executar operações pela interface e verificar
os dados armazenados no localStorage.

### 3.6 Partição de Equivalência (EP)

Divisão das entradas em classes válidas e inválidas,
selecionando representantes de cada classe.

### 3.7 Análise de Valor Limite (BVA)

Seleção de valores próximos às fronteiras das partições.

Será utilizada a abordagem de dois valores, considerando
o limite e o valor imediatamente adjacente.

### 3.8 Tabela de decisão

Avaliação de combinações de condições e ações.

Aplicação: nível de energia e existência de versão mínima.

### 3.9 Testes de confirmação e regressão

Os testes de confirmação verificam se um defeito foi corrigido.

Os testes de regressão verificam se uma alteração introduziu
problemas em funcionalidades anteriormente existentes.

### 3.10 Priorização baseada em risco

Considerando que testes exaustivos são inviáveis, serão
priorizados os cenários relacionados à perda de dados,
validação de entradas e regras centrais do Bloom.

## 4. Ambiente de teste

- Sistema operacional: Windows.
- Navegador: Google Chrome.
- Ambiente local: VS Code com Live Server.
- Ambiente de produção: GitHub Pages.
- Armazenamento: localStorage.
- Ferramentas: Chrome DevTools e console JavaScript.

URL de produção:
https://analuisa-r.github.io/Bloom-app/

A versão do navegador, o commit testado e a data de execução
deverão ser registrados em cada rodada.

## 5. Preparação

1. Identificar a versão da aplicação que será testada.
2. Abrir a aplicação no ambiente selecionado.
3. Utilizar dados fictícios.
4. Preparar as pré-condições de cada caso de teste.
5. Executar os passos na ordem especificada.
6. Comparar o resultado obtido com o resultado esperado.
7. Registrar o status e as evidências.
8. Registrar os defeitos encontrados.

Os testes devem ser independentes sempre que possível.

A limpeza do armazenamento deverá ocorrer somente quando
exigida pelas pré-condições, utilizando um ambiente de teste
sem dados pessoais importantes.

## 6. Critérios de entrada e saída

### Critérios de entrada

- Requisitos documentados e atualizados.
- Aplicação disponível para execução.
- Ambiente de teste preparado.
- Casos de teste definidos.

### Critérios de saída

- Casos prioritários executados.
- Resultados reais registrados.
- Defeitos críticos corrigidos e submetidos a reteste.
- Pendências e limitações documentadas.

### Status dos casos de teste

- Draft: caso elaborado, ainda não executado.
- Pass: resultado obtido corresponde ao esperado.
- Fail: resultado obtido diverge do esperado.
- Blocked: execução impedida por uma dependência ou problema.

### Classificação dos defeitos

- Crítico: impede o funcionamento essencial ou causa perda de dados.
- Alto: compromete uma funcionalidade importante.
- Médio: compromete parcialmente uma funcionalidade.
- Baixo: problema visual ou de baixo impacto.

## 7. Casos de teste
Legenda de status: **P** = passou, **F** = falhou. Preencher "Obtido", "Status" e a data de execução.

### 7.1 Nome e saudação (Meu dia)
| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|----|------|---------|--------|--------------------|--------|--------|
| CT01 | RF01, RN07 | Classe válida | Dados limpos. Em Meu dia, digitar "Ana" e clicar em Começar | Painel aparece; título mostra a saudação e "Ana" | | |
| CT02 | RN07 | Valor limite | Digitar "A" (1 letra) e clicar em Começar | Mensagem "Digite um nome com pelo menos 2 letras."; nome não é salvo | | |
| CT03 | RN07 | Valor limite | Digitar "Li" (2 letras) | Nome aceito | | |
| CT04 | RN07 | Classe inválida | Deixar vazio, ou digitar só espaços | Mensagem de erro; nome não é salvo | | |
| CT05 | RF13, RN14 | Valor limite | No console: `saudacaoPorHora(11)`, `(12)`, `(17)`, `(18)` | "Bom dia", "Boa tarde", "Boa tarde", "Boa noite" | | |

### 7.2 Energia
| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|----|------|---------|--------|--------------------|--------|--------|
| CT06 | RF06 | Classe válida | Em Meu dia, clicar em Baixa | Cartão marcado; texto sobre versão leve; aparece "Ver meus hábitos de hoje" | | |
| CT07 | RF06 | Classe válida | Clicar em Média e depois em Alta | Só o último fica marcado; o texto muda a cada escolha | | |
| CT08 | RF06, RNF03 | Persistência | Escolher uma energia, fechar a aba e reabrir | A energia continua marcada | | |
| CT09 | RN05 | Classe inválida | Dados limpos, sem escolher energia: abrir Meu dia e Hábitos | "Ver meus hábitos" oculto; em Hábitos aparece "ainda não registrada"; a lista usa a versão completa | | |

### 7.3 Hábitos
| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|----|------|---------|--------|--------------------|--------|--------|
| CT10 | RF02, RN01 | Classe válida | Criar hábito "Ler" com categoria Estudos | Aparece na lista com a categoria | | |
| CT11 | RN01 | Valor limite | Criar hábito com nome de 1 letra | Mensagem de erro; hábito não é criado | | |
| CT12 | RN01 | Valor limite | Criar hábito com nome de 2 letras | Hábito criado | | |
| CT13 | RN01 | Classe inválida | Criar hábito com nome vazio ou só espaços | Mensagem de erro | | |
| CT14 | RN01 | Classe válida | Abrir o campo Categoria | Mostra Estudos, Autocuidado, Organização e Bem-estar | | |
| CT15 | RF02 | Classe válida | Criar hábito sem versão mínima | Hábito criado normalmente | | |
| CT16 | RF04, RN02 | Classe válida | Marcar a caixinha de um hábito | Hábito fica concluído | | |
| CT17 | RN02 | Classe válida | Desmarcar o hábito concluído | Volta a pendente | | |
| CT18 | RF03 | Classe válida | Clicar em Editar e informar novo nome, categoria válida e versão mínima | Dados atualizados na lista | | |
| CT19 | RN01 | Valor limite | Clicar em Editar e informar nome de 1 letra | Nenhuma alteração é aplicada | | |
| CT20 | RN01 | Classe inválida | Editar com categoria escrita errada (ex.: "Estudo") | Mensagem "Verifique o nome e a categoria."; nada muda | | |
| CT21 | RF03, RN12 | Classe válida | Excluir e confirmar | Hábito removido | | |
| CT22 | RN12 | Classe válida | Excluir e cancelar | Hábito continua na lista | | |
| CT23 | RF03 | Efeito colateral | Concluir um hábito, excluí-lo e criar outro | O novo hábito não aparece concluído | | |
| CT24 | RF08, RN06 | Classe válida | Criar hábito e concluir hoje | "Constância: 3%" (1 dia em 30) | | |
| CT25 | RF08 | Classe válida | Desmarcar o hábito | "Constância: 0%" | | |
| CT26 | RNF03 | Persistência | Criar hábitos, concluir um, recarregar a página | Hábitos e conclusões continuam | | |

### 7.4 Versão mínima (tabela de decisão)
| ID | Req. | Energia | Tem versão mínima | Resultado esperado | Obtido | Status |
|----|------|---------|-------------------|--------------------|--------|--------|
| CT27 | RF07, RN03 | Baixa | Sim | Texto principal é a versão mínima; abaixo, "Versão completa: ..." | | |
| CT28 | RN03 | Baixa | Não | Mostra o nome do hábito | | |
| CT29 | RN03 | Média | Sim | Mostra o nome; abaixo, "Versão mínima: ..." | | |
| CT30 | RN03 | Alta | Sim | Mostra o nome; abaixo, "Versão mínima: ..." | | |
| CT31 | RN05 | Sem registro | Sim | Comporta-se como Média | | |
| CT32 | RN04 | Baixa | Sim | Concluir na energia baixa e mudar para Alta: o hábito continua com a versão mínima e "Concluído na versão mínima" | | |


### 7.5 Jardim (Meu dia)

| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|---|---|---|---|---|---|---|
| CT33 | RF12, RN13 | BVA | Cadastrar 12 hábitos e acessar Meu dia | Exibir 12 plantas | | Draft |
| CT34 | RF12, RF18, RN19 | EP | Com 3 hábitos pendentes, concluir 1 | 33%; 1 flor e 2 brotos | | Draft |
| CT35 | RF12, RF18, RN19 | EP | Com 3 hábitos pendentes, concluir 2 | 67%; 2 flores e 1 broto | | Draft |
| CT36 | RF12, RF18, RN19 | EP | Com 3 hábitos pendentes, concluir os 3 | 100%; 3 flores | | Draft |
| CT37 | RF12, RN19 | EP | Acessar Meu dia sem hábitos cadastrados | Progresso de 0% e estado vazio | | Draft |
| CT71 | RF12, RN13 | BVA | Cadastrar 13 hábitos e acessar Meu dia | Exibir 12 plantas e indicador +1 | | Draft |

### 7.6 Metas
| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|----|------|---------|--------|--------------------|--------|--------|
| CT38 | RF09, RN08 | Classe válida | Criar meta com título, descrição e data futura | Meta aparece com "faltam N dias" e etiqueta "Em andamento" | | |
| CT39 | RN08 | Valor limite | Título com 1 letra | Mensagem de erro | | |
| CT40 | RN08 | Valor limite | Título com 2 letras | Meta criada | | |
| CT41 | RN08 | Classe inválida | Deixar a data-alvo vazia | Mensagem "Escolha a data-alvo da meta." | | |
| CT42 | RN08 | Valor limite | Data-alvo de ontem (digitar no campo) | Mensagem de erro; meta não é criada | | |
| CT43 | RN08 | Valor limite | Data-alvo de hoje | Meta criada; "Prazo: hoje" | | |
| CT44 | RF10, RN09 | Classe válida | Marcar a meta como concluída | Etiqueta "Concluída"; resumo "Metas cuidadas" atualiza | | |
| CT45 | RF10 | Classe válida | Desmarcar a meta | Volta a "Em andamento" | | |
| CT46 | RF10 | Classe válida | Editar título, descrição e data | Dados atualizados | | |
| CT47 | RN08 | Classe inválida | Editar uma meta e colocar data anterior à criação | Mensagem de erro; meta não muda | | |
| CT48 | RF10 | Classe válida | Editar e clicar em Cancelar edição | Formulário volta ao modo "nova meta" | | |
| CT49 | RN12 | Classe válida | Excluir e confirmar; depois excluir e cancelar | Confirmar remove; cancelar mantém | | |
| CT50 | RN15, RN09 | Classe válida | No console: `situacaoDaMeta({concluida:false, dataAlvo:'2020-01-01'})` e com `concluida:true` | "prazo passou" e "concluída" | | |
| CT51 | RNF03 | Persistência | Criar metas, recarregar | Metas continuam | | |

### 7.7 Diário
| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|----|------|---------|--------|--------------------|--------|--------|
| CT52 | RF11, RN10 | Classe válida | Data de hoje, humor Leve, texto "Dia bom" | Registro aparece com data por extenso e humor | | |
| CT53 | RN16 | Classe inválida | Salvar sem escolher humor | Mensagem "Escolha como foi o seu dia." | | |
| CT54 | RN10 | Classe inválida | Texto vazio | Mensagem "Escreva um pouco sobre o seu dia." | | |
| CT55 | RN10 | Classe inválida | Texto só com espaços | Mesma mensagem de erro | | |
| CT56 | RN10 | Classe inválida | Apagar a data e salvar | Mensagem "Escolha a data do registro." | | |
| CT57 | RN16 | Valor limite | No console: `validarEntradaDeDiario` com a data de amanhã (AAAA-MM-DD), humor "Leve" e texto "oi" | "A data do registro não pode ser futura." | | |
| CT58 | RN16 | Valor limite | Data de hoje, com humor e texto | Registro salvo | | |
| CT59 | RN17 | Classe válida | Salvar um registro de ontem e outro de hoje | O de hoje aparece primeiro | | |
| CT60 | RF11 | Classe válida | Editar um registro e salvar | Dados atualizados | | |
| CT61 | RF11, RN10 | Classe inválida | Editar apagando o texto | Mensagem de erro; registro não muda | | |
| CT62 | RF11 | Classe válida | Editar e clicar em Cancelar edição | Formulário volta ao modo "novo registro" | | |
| CT63 | RN12 | Classe válida | Excluir e confirmar; depois excluir e cancelar | Confirmar remove; cancelar mantém | | |
| CT64 | RNF03 | Persistência | Criar registros, recarregar | Registros continuam | | |

### 7.8 Navegação e interface
| ID | Req. | Técnica | Passos | Resultado esperado | Obtido | Status |
|----|------|---------|--------|--------------------|--------|--------|
| CT65 | RF14 | Fluxo | Landing: clicar em "Começar agora" | Abre Meu dia | | |
| CT66 | RF14 | Fluxo | Em cada página, clicar nos 4 links do menu | Cada link abre a página certa; a página atual aparece destacada | | |
| CT67 | RF14 | Fluxo | Em Meu dia, escolher energia e clicar em "Ver meus hábitos de hoje"; em Hábitos, clicar em "mudar" | Leva a Hábitos e volta a Meu dia | | |
| CT68 | RNF01 | Classe | Ferramentas do Desenvolvedor (F12) > modo celular, larguras de 360, 768 e 1280 px | Sem rolagem lateral; colunas empilham no celular | | |
| CT69 | RNF09 | Exploratório | Navegar pelos formulários só com Tab, Enter e espaço | Todos os campos e botões são alcançados e usados | | |
| CT70 | RNF08 | Inspeção | Ler todas as mensagens e etiquetas | Nenhuma usa linguagem de cobrança ou punição | | |

## 8. Teste de usabilidade
Pedir a 3 pessoas que, sem ajuda, executem: (1) informar o nome, (2) registrar a energia, (3) criar um hábito com versão mínima, (4) concluí-lo, (5) criar uma meta, (6) escrever no diário.

| Pessoa | Conseguiu todas as tarefas? | Onde hesitou ou errou? | Sugestão |
|--------|-----------------------------|------------------------|----------|
| 1 | | | |
| 2 | | | |
| 3 | | | |

## 9. Registro de defeitos
| ID | Caso | Descrição | Gravidade | Corrigido em (commit) | Reteste |
|----|------|-----------|-----------|-----------------------|---------|
| D01 | | | | | |

## 10. Rastreabilidade (requisito × casos)
| Requisito | Casos |
|-----------|-------|
| RF01, RN07 | CT01 a CT04 |
| RF02, RN01 | CT10 a CT15 |
| RF03, RN12 | CT18 a CT23 |
| RF04, RN02 | CT16, CT17 |
| RF05 | CT10, CT26 |
| RF06, RN05 | CT06 a CT09 |
| RF07, RN03, RN04 | CT27 a CT32 |
| RF08, RN06 | CT24, CT25 |
| RF09, RN08 | CT38 a CT43 |
| RF10, RN09, RN15 | CT44 a CT51 |
| RF11, RN10, RN16, RN17 | CT52 a CT64 |
| RF12, RN13 | CT33 a CT37 |
| RF13, RN14 | CT05 |
| RF14 | CT65 a CT67 |
| RNF01, RNF08, RNF09 | CT68 a CT70 |
| RNF03, RN11 | CT08, CT26, CT51, CT64 |


## 11. Execução

- Data: 01/12/2026.
- Responsável: Ana Luísa.
- Ambiente: GitHub Pages.
- Casos catalogados: 74.
- Casos executados: 48.
- Casos aprovados: 48.
- Casos reprovados: 0.
- Casos complementares pendentes: 26.

Os resultados oficiais estão consolidados na seção 15.
As evidências estão disponíveis nas seções 14 e 15.5.

## 12. Modelagem da massa de dados

### 12.1 Partição de Equivalência (EP)

| ID | Campo | Partição | Representante | Resultado esperado |
|---|---|---|---|---|
| EP01 | Nome da usuária | Válida: 2 ou mais caracteres | Ana | Aceitar |
| EP02 | Nome da usuária | Inválida: menos de 2 caracteres | A | Rejeitar |
| EP03 | Nome do hábito | Válida: 2 ou mais caracteres | Estudar | Aceitar |
| EP04 | Nome do hábito | Inválida: menos de 2 caracteres | E | Rejeitar |
| EP05 | Categoria | Válida | Estudos | Aceitar |
| EP06 | Categoria | Inválida | Esportes | Rejeitar |
| EP07 | Energia | Válida | Baixa | Aceitar |
| EP08 | Energia | Inválida | Muito alta | Rejeitar |
| EP09 | Título da meta | Válida | Ler um livro | Aceitar |
| EP10 | Título da meta | Inválida | L | Rejeitar |
| EP11 | Andamento da meta | Válida | 50% | Aceitar |
| EP12 | Andamento da meta | Inválida | 35% | Rejeitar |
| EP13 | Humor do diário | Válida | Leve | Aceitar |
| EP14 | Humor do diário | Inválida | Valor desconhecido | Rejeitar |
| EP15 | Texto do diário | Válida: texto não vazio | Dia produtivo | Aceitar |
| EP16 | Texto do diário | Inválida: vazio após trim | Espaços | Rejeitar |

Os valores inválidos indisponíveis nos formulários poderão
ser testados diretamente nas funções de validação.

### 12.2 Análise de Valor Limite (BVA de dois valores)

| ID | Campo | Valor de teste | Resultado esperado |
|---|---|---|---|
| BVA01 | Nome da usuária | 1 caractere | Rejeitar |
| BVA02 | Nome da usuária | 2 caracteres | Aceitar |
| BVA03 | Nome do hábito | 1 caractere | Rejeitar |
| BVA04 | Nome do hábito | 2 caracteres | Aceitar |
| BVA05 | Título da meta | 1 caractere | Rejeitar |
| BVA06 | Título da meta | 2 caracteres | Aceitar |
| BVA07 | Data de nova meta | Ontem | Rejeitar |
| BVA08 | Data de nova meta | Hoje | Aceitar |
| BVA09 | Data do diário | Hoje | Aceitar |
| BVA10 | Data do diário | Amanhã | Rejeitar |
| BVA11 | Jardim | 12 hábitos | Exibir 12 plantas |
| BVA12 | Jardim | 13 hábitos | Exibir 12 plantas e +1 |
| BVA13 | Saudação | 11h59 | Bom dia |
| BVA14 | Saudação | 12h00 | Boa tarde |
| BVA15 | Saudação | 17h59 | Boa tarde |
| BVA16 | Saudação | 18h00 | Boa noite |

### 12.3 Tabela de decisão — Adaptação à energia

| Condição ou ação | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 |
|---|---|---|---|---|---|---|---|---|
| Energia | Baixa | Baixa | Média | Média | Alta | Alta | Sem registro | Sem registro |
| Possui versão mínima? | Sim | Não | Sim | Não | Sim | Não | Sim | Não |
| Exibir versão mínima como principal | X | - | - | - | - | - | - | - |
| Exibir versão completa como principal | - | X | X | X | X | X | X | X |

A tabela considera hábitos ainda não concluídos.

Na ausência de registro de energia, o sistema considera
energia média, conforme RN05.

A versão utilizada na conclusão deve ser preservada,
conforme RN04.

## 13. Rastreabilidade complementar

| Requisito | Caso de teste | Defeito relacionado |
|---|---|---|
| RF01, RN07 | CT01, CT02, CT03 | — |
| RF02, RN01 | CT10, CT11, CT12 | — |
| RNF03, RN11 | CT26 | — |
| RF07, RN03 | CT27, CT72 | — |
| RF12, RN13 | CT33 a CT37, CT71 | BUG-002 |
| RF18, RN19 | CT34 a CT37 | — |
| RF09, RN08, RN18 | CT38 | — |
| RF11, RN10, RN16 | CT52 | — |
| RNF01, UI06 | CT68 | — |
| RNF11 | CT73 | BUG-001 |
| RF09, RN18 | CT74 | — |
Os casos detalhados estão disponíveis em casos-de-teste.md.

Os defeitos estão documentados em registro-de-defeitos.md.

Os resultados de execução deverão ser atualizados
na tabela geral e nos casos detalhados correspondentes.


## 14. Evidências da execução dos testes

- Data da execução: 01/12/2026.
- Navegador: Google Chrome.
- Sistema operacional: Windows.
- Ambiente: GitHub Pages.
- Modalidade: Testes manuais em janela anônima.
- Responsável: Desenvolvedora do projeto.

### 14.1 Resultados observados

| Caso | Resultado observado | Situação | Evidência |
|---|---|---|---|
| CT02 | Nome com uma letra rejeitado e mensagem de validação exibida. | Pass | [Visualizar](evidencias/CT02-nome-invalido.png) |
| CT10 | Hábito cadastrado e apresentado na categoria Estudos. | Pass | [Visualizar](evidencias/03-CT10-habito-cadastrado.png) |
| CT26 | Dados presentes no armazenamento local. | Evidência parcial | [Visualizar](evidencias/08-localstorage.png) |
| CT27 | Energia baixa selecionada. | Evidência parcial | [Visualizar](evidencias/04-CT27-energia-baixa.png) |
| CT44 | Meta concluída e indicador atualizado para 100%. | Pass | [Visualizar](evidencias/06-CT44-meta-concluida.png) |
| CT52 | Registro apresentado com data, humor e texto. | Pass | [Visualizar](evidencias/07-CT52-diario.png) |
| CT68 | Interface adaptada à largura de 360 pixels. | Evidência parcial | [Visualizar](evidencias/09-CT68-responsividade-360px.png) |
| RF12 e RF18 | Jardim florido e progresso de 100% com um hábito concluído. | Cenário complementar aprovado | [Visualizar](evidencias/05-jardim-100-porcento.png) |

### 14.2 Considerações sobre a execução

As evidências foram coletadas durante a execução manual
da aplicação publicada no GitHub Pages.

Foram priorizados cenários relacionados às principais
funcionalidades e regras de negócio do Bloom.

As capturas de tela são representativas e não substituem
a execução individual de todos os casos de teste.

Os casos não executados permanecem pendentes de validação.

## 15. Relatório final de execução dos testes

### 15.1 Identificação

- Projeto: Bloom — Floresça no seu ritmo.
- Data de execução: 01/12/2026.
- Tipo de execução: Manual.
- Ambiente: GitHub Pages.
- Navegador: Google Chrome.
- Sistema operacional: Windows.

### 15.2 Resultados dos testes prioritários

| ID | Cenário validado | Resultado obtido | Status |
|---|---|---|---|
| CT02 | Nome com uma letra | Nome rejeitado | Pass |
| CT03 | Nome com duas letras | Nome aceito | Pass |
| CT04 | Nome vazio | Cadastro impedido | Pass |
| CT10 | Cadastro de hábito | Hábito cadastrado | Pass |
| CT11 | Nome de hábito inválido | Cadastro impedido | Pass |
| CT15 | Hábito sem versão mínima | Cadastro realizado | Pass |
| CT17 | Desmarcação de hábito | Hábito voltou a pendente | Pass |
| CT18 | Edição de hábito | Dados atualizados | Pass |
| CT21 | Exclusão confirmada | Hábito removido | Pass |
| CT22 | Exclusão cancelada | Hábito mantido | Pass |
| CT24 | Constância após conclusão | Constância de 3% | Pass |
| CT25 | Constância após desmarcação | Constância de 0% | Pass |
| CT26 | Persistência de hábitos | Dados preservados | Pass |
| CT27 | Energia baixa | Versão mínima apresentada | Pass |
| CT32 | Alteração de energia após conclusão | Versão concluída preservada | Pass |
| CT34 | Progresso parcial | 33% de conclusão | Pass |
| CT35 | Progresso parcial | 67% de conclusão | Pass |
| CT36 | Progresso completo | 100% de conclusão | Pass |
| CT38 | Cadastro de meta | Meta cadastrada | Pass |
| CT39 | Título inválido | Cadastro impedido | Pass |
| CT44 | Conclusão de meta | Meta concluída | Pass |
| CT45 | Reabertura de meta | Meta voltou a em andamento | Pass |
| CT46 | Edição de meta | Dados atualizados | Pass |
| CT49 | Confirmação e cancelamento de exclusão | Comportamento esperado | Pass |
| CT51 | Persistência de metas | Dados preservados | Pass |
| CT52 | Cadastro no diário | Registro apresentado | Pass |
| CT53 | Ausência de humor | Cadastro impedido | Pass |
| CT54 | Ausência de texto | Cadastro impedido | Pass |
| CT60 | Edição de registro | Dados atualizados | Pass |
| CT63 | Confirmação e cancelamento de exclusão | Comportamento esperado | Pass |
| CT64 | Persistência do diário | Dados preservados | Pass |
| CT66 | Navegação entre módulos | Navegação realizada corretamente | Pass |
| CT68 | Responsividade | Interface adaptada às larguras testadas | Pass |
| CT69 | Navegação por teclado | Elementos acessíveis pelo teclado | Pass |

| CT01 | Cadastro de nome válido | Nome aceito | Pass |
| CT12 | Nome de hábito com dois caracteres | Cadastro aceito | Pass |
| CT16 | Conclusão de hábito | Progresso atualizado | Pass |
| CT28 | Energia baixa sem versão mínima | Versão completa apresentada | Pass |
| CT29 | Energia média | Versão completa apresentada | Pass |
| CT30 | Energia alta | Versão completa apresentada | Pass |
| CT33 | Limite de 12 hábitos | 12 plantas apresentadas | Pass |
| CT40 | Título de meta com dois caracteres | Cadastro aceito | Pass |
| CT42 | Data-alvo anterior à atual | Cadastro impedido | Pass |
| CT43 | Data-alvo igual à atual | Cadastro aceito | Pass |
| CT71 | Jardim com 13 hábitos | 12 plantas e indicador +1 | Pass |
| CT72 | Caminhos condicionais da versão mínima | Quatro combinações aprovadas | Pass |
| CT73 | Simulação de falha de armazenamento | Três verificações aprovadas | Pass |
| CT74 | Andamento das metas | Percentuais de 25% e 75% preservados | Pass |


### 15.3 Indicadores de execução

- Total de casos catalogados: 74.
- Suíte executada nesta entrega: 48.
- Casos aprovados: 48.
- Casos reprovados: 0.
- Casos complementares pendentes: 26.
- Taxa de aprovação dos executados: 100%.
- Percentual de execução do catálogo: 64,86%.

### 15.4 Estratégia de priorização

A suíte executada foi consolidada após duas rodadas
de testes, considerando os principais fluxos,
as regras de negócio e os riscos da aplicação.

Os demais casos permanecem catalogados para
ampliação futura da cobertura.

Foram exercitadas técnicas de particionamento de
equivalência, análise de valor-limite, tabela de
decisão, caixa preta, caixa branca e caixa cinza.

### 15.5 Evidências complementares

| Caso | Evidência |
|---|---|
| CT72 | [Teste de caixa branca](evidencias/CT72-caixa-branca.png) |
| CT73 | [Simulação de falha](evidencias/CT73-falha-armazenamento.png) |

### 15.6 Limitações

A aprovação dos casos executados não garante
a ausência absoluta de defeitos.

As capturas de tela são representativas dos testes.

O tratamento de falhas de armazenamento foi
validado na função de salvamento e no cadastro
de hábitos, sem abranger todas as operações.

### 15.7 Conclusão

A aplicação apresentou resultados satisfatórios
nos 48 casos executados, incluindo validações
funcionais, não funcionais e estruturais.

O Bloom encontra-se apto à entrega acadêmica
dentro do escopo efetivamente validado.


---

## CT74 — Validação do andamento das metas

- Módulo: Metas.
- Requisitos: RF09, RN18.
- Tipo: Funcional.
- Abordagem: Black-Box.
- Técnica: Particionamento de equivalência.
- Prioridade: Alta.

### Pré-condições

- Aplicação disponível.
- Armazenamento local disponível.

### Passos

1. Acessar a página Metas.
2. Cadastrar uma meta com andamento de 25%.
3. Verificar o percentual apresentado.
4. Editar o andamento para 75%.
5. Recarregar a página.
6. Verificar a persistência do percentual.

### Resultado esperado

Os percentuais são apresentados corretamente
e permanecem após recarregar a página.

### Registro de execução

- Resultado obtido: Conforme o esperado.
- Status: Pass.
- Data: 01/12/2026.
- Defeito relacionado: Nenhum identificado.
