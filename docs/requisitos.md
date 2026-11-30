
# Documento de Requisitos — Bloom (versão 2.2)

## 1. Identificação do projeto

- Projeto: Bloom — Floresça no seu ritmo
- Disciplinas: Engenharia de Requisitos e Testes de Software e Coding
- Tipo de sistema: Aplicação web
- Tecnologias: HTML5, CSS3 e JavaScript
- Armazenamento: localStorage
- Versionamento: Git e GitHub
- Publicação: GitHub Pages

## 2. Visão do produto

O Bloom é uma aplicação web de gerenciamento de hábitos, metas e diário pessoal que se adapta ao nível de energia da usuária.

O sistema busca incentivar uma rotina equilibrada, respeitando os limites individuais e evitando uma abordagem baseada em cobrança ou punição.

Em dias de baixa energia, o sistema apresenta versões mínimas dos hábitos, quando cadastradas. A constância dos últimos 30 dias substitui a lógica tradicional de sequências consecutivas (streaks).

### 2.1 Problema identificado

Aplicações tradicionais de produtividade frequentemente utilizam metas rígidas e sequências consecutivas, desconsiderando as variações de energia e disposição das pessoas.

### 2.2 Solução proposta

Oferecer uma ferramenta de organização pessoal que permita acompanhar hábitos, estabelecer metas e registrar experiências diárias de maneira flexível e acolhedora.

### 2.3 Público-alvo

Mulheres jovens, especialmente estudantes e profissionais que possuem uma rotina intensa e desejam desenvolver hábitos saudáveis.

### 2.4 Objetivos específicos

- Facilitar a organização da rotina.
- Adaptar os hábitos ao nível de energia.
- Incentivar a constância sem cobranças excessivas.
- Permitir o acompanhamento de metas pessoais.
- Estimular a reflexão por meio do diário.
- Garantir a persistência local dos dados.

## 3. Requisitos Funcionais

Legenda:
- I: Implementado.
- P: Planejado.
- F: Fora do escopo desta entrega.

O status de implementação não representa aprovação nos testes.

| ID | Requisito | Prioridade | Status |
|---|---|---|---|
| RF01 | O sistema deve solicitar o nome da usuária no primeiro acesso e utilizá-lo na saudação. | Alta | I |
| RF02 | O sistema deve permitir cadastrar hábitos com nome, categoria e versão mínima opcional. | Alta | I |
| RF03 | O sistema deve permitir editar e excluir hábitos cadastrados. | Alta | I |
| RF04 | O sistema deve permitir marcar e desmarcar hábitos como concluídos no dia atual. | Alta | I |
| RF05 | O sistema deve apresentar os hábitos do dia e suas respectivas categorias. | Alta | I |
| RF06 | O sistema deve permitir registrar o nível de energia do dia como baixa, média ou alta. | Alta | I |
| RF07 | O sistema deve apresentar a versão mínima dos hábitos quando a energia for baixa e houver uma versão mínima cadastrada. | Alta | I |
| RF08 | O sistema deve calcular e apresentar a constância de cada hábito nos últimos 30 dias. | Média | I |
| RF09 | O sistema deve permitir cadastrar metas com título, descrição opcional, data-alvo e percentual de andamento. | Alta | I |
| RF10 | O sistema deve permitir editar, excluir, concluir e reabrir metas, apresentando seu andamento e prazo restante. | Alta | I |
| RF11 | O sistema deve permitir cadastrar, editar e excluir registros do diário contendo data, humor e texto. | Média | I |
| RF12 | O sistema deve apresentar um jardim virtual com uma planta por hábito, exibindo brotos para hábitos pendentes e flores para hábitos concluídos, limitado a 12 plantas visíveis. | Média | I |
| RF13 | O sistema deve apresentar uma saudação de acordo com o horário atual. | Baixa | I |
| RF14 | O sistema deve permitir a navegação entre Meu dia, Hábitos, Metas e Diário. | Alta | I |
| RF15 | O sistema deve apresentar uma frase motivacional diferente a cada dia. | Baixa | F |
| RF16 | O sistema deve apresentar um resumo semanal de progresso. | Baixa | F |
| RF17 | O sistema deve apresentar uma retrospectiva semanal relacionando energia, humor e hábitos concluídos. | Baixa | F |
| RF18 | O sistema deve apresentar a quantidade e o percentual de hábitos concluídos no dia. | Alta | I |
| RF19 | O sistema deve apresentar a quantidade e o percentual de metas concluídas. | Média | I |
| RF20 | O sistema deve listar os registros do diário em ordem cronológica decrescente. | Média | I |

## 4. Requisitos Não Funcionais

| ID | Requisito | Critério de aceitação |
|---|---|---|
| RNF01 | Responsividade | A interface deve funcionar em celulares, tablets e computadores, sem rolagem horizontal indevida. |
| RNF02 | Desempenho | As telas principais devem carregar em menos de 2 segundos em condições de teste registradas. |
| RNF03 | Persistência | Os dados devem permanecer armazenados após recarregar ou fechar e reabrir o navegador, desde que o armazenamento não seja apagado. |
| RNF04 | Identidade visual | A interface deve utilizar uma paleta consistente de rosa, creme e verde-sálvia. |
| RNF05 | Manutenibilidade | O acesso direto ao localStorage deve ser centralizado no módulo storage.js. |
| RNF06 | Disponibilidade | A aplicação deve estar publicada e acessível publicamente pelo GitHub Pages. |
| RNF07 | Qualidade do código | O código deve apresentar nomes significativos, organização de arquivos e separação de responsabilidades. |
| RNF08 | Linguagem acolhedora | As mensagens não devem utilizar linguagem de punição ou cobrança excessiva. |
| RNF09 | Acessibilidade | Os campos devem possuir rótulos associados e os controles devem permitir navegação pelo teclado. |
| RNF10 | Compatibilidade | O sistema deve funcionar nas versões atuais do Google Chrome. |
| RNF11 | Confiabilidade | As operações de gravação devem tratar falhas de armazenamento e evitar informar sucesso indevidamente. |

Os critérios de aceitação deverão ser verificados durante a execução dos testes.

## 5. Regras de Negócio

| ID | Regra |
|---|---|
| RN01 | Todo hábito deve possuir nome com pelo menos 2 caracteres, desconsiderando espaços nas extremidades, e uma categoria válida: Estudos, Autocuidado, Organização ou Bem-estar. |
| RN02 | Um hábito só pode estar concluído uma vez por dia. Uma nova marcação desfaz a conclusão. |
| RN03 | Quando a energia for baixa e existir uma versão mínima cadastrada, o sistema deve apresentar essa versão. Nos demais casos, deve apresentar a versão completa. |
| RN04 | A conclusão da versão mínima possui o mesmo valor da conclusão da versão completa. A versão registrada na conclusão deve ser preservada mesmo após mudanças de energia. |
| RN05 | Na ausência de registro de energia, o sistema deve considerar energia média. |
| RN06 | A constância corresponde à quantidade de dias concluídos nos últimos 30 dias, dividida por 30 e multiplicada por 100, com arredondamento. |
| RN07 | O nome da usuária deve possuir pelo menos 2 caracteres, desconsiderando espaços nas extremidades. |
| RN08 | Toda meta deve possuir título com pelo menos 2 caracteres e data-alvo igual ou posterior à data de criação. |
| RN09 | Metas concluídas não devem ser classificadas como em andamento. |
| RN10 | Todo registro do diário deve possuir data e texto não vazio. Textos contendo somente espaços são inválidos. |
| RN11 | Os dados devem permanecer no navegador utilizado, sem sincronização entre dispositivos. |
| RN12 | A exclusão de hábitos, metas ou registros do diário deve exigir confirmação da usuária. |
| RN13 | O jardim deve apresentar uma planta por hábito. Hábitos pendentes são representados por brotos e hábitos concluídos por flores. Devem ser exibidas até 12 plantas, indicando as excedentes por +N. |
| RN14 | A saudação deve ser Bom dia antes das 12h, Boa tarde entre 12h e 17h59 e Boa noite a partir das 18h. |
| RN15 | Metas não concluídas com prazo vencido devem apresentar a situação "prazo passou", permitindo a edição do prazo. |
| RN16 | O diário deve exigir um humor válido: Leve, Tranquilo, Cansativo ou Difícil. A data não pode ser futura. |
| RN17 | Os registros do diário devem ser ordenados da data mais recente para a mais antiga. Registros da mesma data devem ser ordenados pelo momento de criação. |
| RN18 | O andamento de uma meta deve aceitar os valores 0%, 25%, 50%, 75% e 100%. Metas marcadas como concluídas devem apresentar 100%. |
| RN19 | O progresso diário deve corresponder à quantidade de hábitos concluídos dividida pelo total de hábitos, multiplicada por 100 e arredondada. Na ausência de hábitos, o progresso deve ser 0%. |
| RN20 | A exclusão de um hábito deve remover seus registros de conclusão anteriores. |
| RN21 | O registro de energia deve estar associado à data em que foi realizado. |
| RN22 | O percentual de metas concluídas deve corresponder à quantidade de metas concluídas dividida pelo total de metas, multiplicada por 100 e arredondada. Na ausência de metas, o percentual deve ser 0%. |

## 6. Matriz de rastreabilidade

A matriz relaciona os requisitos funcionais às regras de negócio e aos principais módulos responsáveis por sua implementação.

| Requisito | Regras relacionadas | Módulos principais |
|---|---|---|
| RF01 | RN07 | dados.js, meu-dia.js |
| RF02 | RN01 | dados.js, habitos.js |
| RF03 | RN01, RN12, RN20 | dados.js, habitos.js |
| RF04 | RN02, RN04 | dados.js, lista-habitos.js |
| RF05 | RN01, RN03 | meu-dia.js, lista-habitos.js |
| RF06 | RN05, RN21 | dados.js, cabecalho.js |
| RF07 | RN03, RN04, RN05 | dados.js, lista-habitos.js |
| RF08 | RN06 | dados.js, lista-habitos.js |
| RF09 | RN08, RN18 | dados.js, metas.js |
| RF10 | RN09, RN12, RN15, RN18 | dados.js, metas.js |
| RF11 | RN10, RN12, RN16 | dados.js, diario.js |
| RF12 | RN13 | dados.js, meu-dia.js |
| RF13 | RN14 | dados.js, meu-dia.js |
| RF14 | Não se aplica | cabecalho.js |
| RF18 | RN19 | dados.js, meu-dia.js |
| RF19 | RN22 | dados.js, metas.js |
| RF20 | RN17 | dados.js, diario.js |

Os requisitos RF15, RF16 e RF17 foram retirados do escopo desta entrega por decisão de projeto, priorizando a qualidade e a validação das funcionalidades existentes.

A rastreabilidade com os casos de teste será registrada no plano de testes.

## 7. Restrições do sistema

- A aplicação utiliza armazenamento local.
- Não existe sincronização entre dispositivos.
- A limpeza dos dados do navegador pode remover os registros.
- O sistema não possui autenticação de usuários.
- A publicação utiliza hospedagem estática.
- O funcionamento depende de um navegador compatível com JavaScript e localStorage.

## 8. Fora do escopo

- Cadastro e autenticação de usuários.
- Banco de dados em nuvem.
- Chat e rede social.
- Inteligência artificial.
- Pagamentos.
- Notificações.
- Registro de ciclo menstrual.
- Vínculo automático entre hábitos e metas.
- Frase motivacional diária.
- Resumo semanal de progresso.
- Retrospectiva semanal.

## 9. Validação dos requisitos

Os requisitos serão avaliados por meio de:

- Testes funcionais.
- Partição de equivalência.
- Análise de valores limites.
- Tabelas de decisão.
- Testes de persistência.
- Testes de responsividade.
- Testes de usabilidade.
- Testes de regressão.
- Testes de desempenho.

Os resultados obtidos, defeitos encontrados e evidências deverão ser registrados no plano e no relatório de testes.

## 10. Histórico de versões

| Versão | Descrição |
|---|---|
| 1.0 | Definição inicial do projeto. |
| 2.0 | Introdução da adaptação à energia, armazenamento local e regras de negócio. |
| 2.1 | Inclusão dos requisitos de metas, diário, jardim, saudação e navegação. |
| 2.2 | Atualização do jardim por hábito, andamento das metas, critérios de aceitação, rastreabilidade, restrições e confiabilidade do armazenamento. |
| 2.3 | Consolidação do escopo final da entrega, com a retirada dos requisitos RF15, RF16 e RF17. |

## 11. Definições e abreviações

| Termo | Definição |
|---|---|
| RF | Requisito Funcional |
| RNF | Requisito Não Funcional |
| RN | Regra de Negócio |
| TC | Test Case — Caso de Teste |
| QA | Quality Assurance — Garantia da Qualidade |
| RTM | Requirements Traceability Matrix — Matriz de Rastreabilidade |
| EP | Equivalence Partitioning — Partição de Equivalência |
| BVA | Boundary Value Analysis — Análise de Valor Limite |
| UI | User Interface — Interface do Usuário |
| UX | User Experience — Experiência do Usuário |
| CRUD | Operações de criação, leitura, atualização e exclusão |
| localStorage | Mecanismo de armazenamento local do navegador |

## 12. Casos de uso

### UC01 — Gerenciar hábitos

- Ator: Usuária.
- Pré-condição: Aplicação disponível.
- Requisitos relacionados: RF02, RF03, RF04 e RF05.

Fluxo principal:

1. A usuária acessa a página Hábitos.
2. Informa o nome do hábito.
3. Seleciona uma categoria.
4. Informa uma versão mínima, se desejar.
5. Solicita o cadastro.
6. O sistema valida os dados.
7. O sistema armazena o hábito.
8. O sistema apresenta o hábito na lista.

Fluxo alternativo:

- Caso os dados sejam inválidos, o sistema informa o problema e não realiza o cadastro.

Pós-condição: Hábito disponível para acompanhamento.

### UC02 — Registrar energia diária

- Ator: Usuária.
- Pré-condição: Aplicação disponível.
- Requisitos relacionados: RF06 e RF07.

Fluxo principal:

1. A usuária acessa o sistema.
2. Seleciona o nível de energia.
3. O sistema registra a energia na data atual.
4. O sistema adapta a apresentação dos hábitos.

Fluxo alternativo:

- Caso não exista registro de energia, o sistema considera energia média.

Pós-condição: Hábitos apresentados conforme a energia considerada.

### UC03 — Gerenciar metas

- Ator: Usuária.
- Pré-condição: Aplicação disponível.
- Requisitos relacionados: RF09, RF10 e RF19.

Fluxo principal:

1. A usuária acessa a página Metas.
2. Informa o título.
3. Informa a descrição, se desejar.
4. Seleciona a data-alvo.
5. Seleciona o andamento.
6. Solicita o cadastro.
7. O sistema valida os dados.
8. O sistema armazena a meta.
9. O sistema apresenta a meta na lista.

Fluxo alternativo:

- Caso o título, a data ou o andamento sejam inválidos, o sistema não realiza o cadastro.

Pós-condição: Meta disponível para acompanhamento.

### UC04 — Registrar diário

- Ator: Usuária.
- Pré-condição: Aplicação disponível.
- Requisitos relacionados: RF11 e RF20.

Fluxo principal:

1. A usuária acessa a página Diário.
2. Seleciona a data.
3. Seleciona o humor.
4. Escreve o registro.
5. Solicita o salvamento.
6. O sistema valida os dados.
7. O sistema armazena o registro.
8. O sistema atualiza a lista do diário.

Fluxo alternativo:

- Caso algum campo obrigatório seja inválido, o sistema informa o problema e não salva o registro.

Pós-condição: Registro disponível no histórico do diário.

## 13. Requisitos de dados

| Entidade | Dados armazenados |
|---|---|
| Perfil | Nome da usuária |
| Hábito | Identificador, nome, categoria e versão mínima |
| Conclusão | Data, identificador do hábito e versão concluída |
| Energia | Data e nível de energia |
| Meta | Identificador, título, descrição, data-alvo, andamento, data de criação e situação de conclusão |
| Diário | Identificador, data, humor, texto e momento de criação |

Os dados são armazenados no localStorage em formato JSON, utilizando o prefixo bloom_ nas chaves.

## 14. Suposições e dependências

- O navegador deve possuir suporte a JavaScript.
- O armazenamento local deve estar disponível.
- A data e o horário dependem das configurações do dispositivo.
- A publicação depende da disponibilidade do GitHub Pages.
- Não existe dependência de servidor de aplicação ou banco de dados externo.

## 15. Requisitos de interface e experiência

- UI01: Manter a identidade visual consistente entre as páginas.
- UI02: Apresentar mensagens claras de validação.
- UI03: Oferecer navegação intuitiva entre os módulos.
- UI04: Apresentar indicadores visuais de progresso.
- UI05: Utilizar linguagem acolhedora e não punitiva.
- UI06: Adaptar os componentes a diferentes tamanhos de tela.
- UI07: Permitir a utilização dos controles pelo teclado.

A conformidade desses requisitos deverá ser verificada durante os testes.
