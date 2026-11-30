
# 🌸 Bloom — Floresça no seu ritmo

> Cada pequeno passo também é uma forma de florescer.

Bloom é uma aplicação web de organização pessoal,
acompanhamento de hábitos, metas e bem-estar emocional
que respeita o ritmo e a energia de cada usuária.

## Acesse o projeto

[Conheça o Bloom](https://analuisa-r.github.io/Bloom-app/)

## Contexto acadêmico

Projeto individual desenvolvido para as disciplinas:

- Engenharia de Requisitos e Testes de Software.
- Coding.

Curso: Análise e Desenvolvimento de Sistemas.

## Problema identificado

Muitas ferramentas de produtividade utilizam metas rígidas
e sequências consecutivas, desconsiderando as variações
de energia e disposição das pessoas.

Essa abordagem pode gerar frustração e dificultar
a manutenção de uma rotina equilibrada.

## Solução proposta

O Bloom propõe uma experiência de organização pessoal
flexível e acolhedora, permitindo adaptar os hábitos
à energia disponível em cada dia.

A aplicação valoriza a constância em vez da perfeição.

## Público-alvo

Mulheres jovens, especialmente estudantes e profissionais
que desejam organizar sua rotina e desenvolver hábitos
saudáveis respeitando seus próprios limites.

## Funcionalidades

### Meu dia

- Identificação e saudação personalizada.
- Registro do nível de energia diária.
- Checklist de hábitos.
- Indicador de progresso diário.
- Jardim virtual que floresce conforme os hábitos são concluídos.

### Hábitos

- Cadastro, edição e exclusão.
- Organização por categorias.
- Versão mínima opcional.
- Adaptação conforme a energia diária.
- Cálculo de constância dos últimos 30 dias.

### Metas

- Cadastro, edição e exclusão.
- Definição de prazo.
- Acompanhamento percentual.
- Conclusão e reabertura de metas.
- Resumo de metas concluídas.

### Diário

- Registro de experiências pessoais.
- Seleção de data e humor.
- Edição e exclusão de registros.
- Histórico em ordem cronológica decrescente.

## Diferenciais

### Produtividade adaptativa

Em dias de baixa energia, o Bloom apresenta a versão
mínima dos hábitos que possuem essa alternativa.

### Constância sem punição

A constância é calculada considerando os últimos 30 dias,
sem exigir sequências consecutivas de conclusão.

### Jardim virtual

Cada hábito é representado por uma planta.
Ao concluir um hábito, sua planta floresce.

## Tecnologias utilizadas

- HTML5 — estrutura e semântica.
- CSS3 — estilização e responsividade.
- JavaScript — interatividade e regras de negócio.
- localStorage — persistência dos dados.
- Git — controle de versão.
- GitHub — hospedagem do código-fonte.
- GitHub Pages — publicação da aplicação.

O projeto utiliza JavaScript puro, sem frameworks.

## Arquitetura

A aplicação possui arquitetura front-end modular,
com separação entre interface, regras de negócio
e persistência de dados.

- dados.js: regras de negócio e operações sobre os dados.
- storage.js: gerenciamento do armazenamento local.
- interface.js: funções auxiliares de interface.
- textos.js: centralização dos textos.
- cabecalho.js: navegação e controle de energia.
- lista-habitos.js: componentes da lista de hábitos.
- meu-dia.js: painel diário.
- habitos.js: gerenciamento de hábitos.
- metas.js: gerenciamento de metas.
- diario.js: gerenciamento do diário.
- svg.js: funções auxiliares para ilustrações SVG.

## Estrutura principal

    Bloom-app/
    ├── assets/
    ├── css/
    ├── docs/
    ├── js/
    ├── pages/
    ├── index.html
    └── README.md

## Engenharia de requisitos

A documentação contempla:

- Requisitos funcionais.
- Requisitos não funcionais.
- Regras de negócio.
- Casos de uso.
- Requisitos de dados.
- Critérios de aceitação.
- Matriz de rastreabilidade.
- Restrições e delimitação do escopo.

## Testes de software

O planejamento foi elaborado com base nos conteúdos
estudados em Engenharia de Requisitos e Testes de Software.

Abordagens e técnicas previstas:

- Black-Box.
- White-Box.
- Grey-Box.
- Partição de equivalência.
- Análise de valor limite.
- Tabela de decisão.
- Testes de confirmação e regressão.

Os resultados e evidências serão registrados conforme
a execução efetiva dos casos de teste.

## Documentação

- [Documento de requisitos](docs/requisitos.md)
- [Decisões do projeto](docs/decisao-projeto.md)
- [Plano de testes](docs/plano-de-testes.md)
- [Casos de teste](docs/casos-de-teste.md)
- [Registro de defeitos](docs/registro-de-defeitos.md)

## Como executar localmente

1. Clone o repositório:

       git clone https://github.com/analuisa-r/Bloom-app.git

2. Abra a pasta Bloom-app no Visual Studio Code.
3. Execute o arquivo index.html utilizando o Live Server.

Não é necessário instalar dependências ou configurar
um banco de dados.

## Armazenamento e limitações

Os dados são armazenados localmente no navegador.

A aplicação não possui autenticação, servidor de aplicação
ou sincronização entre dispositivos.

A limpeza do armazenamento do navegador pode remover
os dados cadastrados.

## Escopo da entrega

A versão acadêmica contempla os módulos Meu dia,
Hábitos, Metas e Diário.

Frase motivacional diária, resumo semanal e retrospectiva
semanal não fazem parte do escopo desta entrega.

## Status

Funcionalidades principais implementadas.
Projeto em fase de validação e testes.

## Autoria

Desenvolvido por Ana Luísa.

Projeto acadêmico de Análise e Desenvolvimento de Sistemas.

---

Bloom — Floresça no seu ritmo. 🌸
