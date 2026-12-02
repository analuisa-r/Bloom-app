// diario.js
// Tela do diário: registros com data, humor e anotações, e a energia daquele dia ao lado.
// Regras e dados em dados.js; funções de tela em interface.js.

// Id do registro que está sendo editado (null = criando um novo).
let idEmEdicao = null;

function lerHumorEscolhido() {
  const escolhido = document.querySelector('input[name="humor"]:checked');

  return escolhido ? escolhido.value : '';
}

// "Energia: Baixa" ou "Energia não registrada" para uma data.
function descreverEnergiaDaData(data) {
  const nivel = lerEnergiaDaData(data);

  return nivel ? 'Energia: ' + TEXTOS.energia[nivel].nome : 'Energia não registrada';
}

// ---------- Formulário (criar e editar) ----------

function desenharOpcoesDeHumor() {
  const grupo = elemento('humores');

  HUMORES.forEach(function (humor) {
    const rotulo = document.createElement('label');
    rotulo.className = 'escolha';

    const opcao = document.createElement('input');
    opcao.type = 'radio';
    opcao.name = 'humor';
    opcao.value = humor;

    rotulo.append(opcao, humor);
    grupo.appendChild(rotulo);
  });
}

function desenharEnergiaDoFormulario() {
  const data = elemento('campo-data').value;

  elemento('energia-do-dia').textContent = data === ''
    ? ''
    : descreverEnergiaDaData(data) + ' nesse dia';
}

function prepararFormularioParaCriar() {
  idEmEdicao = null;

  elemento('form-diario').reset();
  elemento('campo-data').max = dataDeHoje();
  elemento('campo-data').value = dataDeHoje();
  elemento('titulo-form').textContent = 'Como foi o seu dia?';
  elemento('botao-salvar').textContent = 'Salvar registro';
  elemento('botao-cancelar').hidden = true;

  desenharEnergiaDoFormulario();
}

function prepararFormularioParaEditar(entrada) {
  idEmEdicao = entrada.id;

  elemento('campo-data').value = entrada.data;
  elemento('campo-texto').value = entrada.texto;

  document.querySelectorAll('input[name="humor"]').forEach(function (opcao) {
    opcao.checked = opcao.value === entrada.humor;
  });

  elemento('titulo-form').textContent = 'Ajustar registro';
  elemento('botao-salvar').textContent = 'Salvar alterações';
  elemento('botao-cancelar').hidden = false;

  desenharEnergiaDoFormulario();
  elemento('campo-texto').focus();
}

// ---------- Desenho da tela ----------

function excluirComConfirmacao(entrada) {
  if (!confirm('Excluir o registro de ' + formatarDataLonga(entrada.data) + '?')) {
    return;
  }

  if (!excluirEntradaDeDiario(entrada.id)) {
  mostrarMensagem('Não foi possível excluir o registro.', 'erro');
  return;
}

  if (idEmEdicao === entrada.id) {
    prepararFormularioParaCriar();
  }

  mostrarMensagem('Registro excluído.', 'sucesso');
  desenharLista();
}

function criarChip(texto, classe) {
  const chip = document.createElement('span');

  chip.className = classe;
  chip.textContent = texto;

  return chip;
}

function desenharLista() {
  const entradas = listarDiarioOrdenado();
  const lista = elemento('lista-diario');

  lista.replaceChildren();

  entradas.forEach(function (entrada) {
    const item = document.createElement('li');
    item.className = 'entrada';

    const data = document.createElement('h3');
    data.textContent = formatarDataLonga(entrada.data);

    const chips = document.createElement('div');
    chips.className = 'entrada-chips';
    chips.append(
      criarChip('Humor: ' + entrada.humor, 'chip chip-rosa'),
      criarChip(descreverEnergiaDaData(entrada.data), 'chip')
    );

    const texto = document.createElement('p');
    texto.className = 'entrada-texto';
    texto.textContent = entrada.texto;

    const acoes = document.createElement('div');
    acoes.className = 'entrada-acoes';
    acoes.append(
      criarBotaoDaLista('Editar', 'botao botao-secundario botao-pequeno',
        'Editar o registro de ' + formatarDataLonga(entrada.data),
        function () { prepararFormularioParaEditar(entrada); }),
      criarBotaoDaLista('Excluir', 'botao botao-perigo botao-pequeno',
        'Excluir o registro de ' + formatarDataLonga(entrada.data),
        function () { excluirComConfirmacao(entrada); })
    );

    item.append(data, chips, texto, acoes);
    lista.appendChild(item);
  });

  elemento('lista-vazia').hidden = entradas.length > 0;
}

// ---------- Eventos ----------

elemento('form-diario').addEventListener('submit', function (evento) {
  evento.preventDefault();

  const data = elemento('campo-data').value;
  const humor = lerHumorEscolhido();
  const texto = elemento('campo-texto').value;

  const editando = idEmEdicao !== null;

  const erro = editando
    ? editarEntradaDeDiario(idEmEdicao, data, humor, texto)
    : criarEntradaDeDiario(data, humor, texto);

  if (erro !== '') {
    mostrarMensagem(erro, 'erro');
    return;
  }

  mostrarMensagem(editando ? 'Registro atualizado.' : 'Registro salvo!', 'sucesso');
  prepararFormularioParaCriar();
  desenharLista();
});

elemento('botao-cancelar').addEventListener('click', prepararFormularioParaCriar);
elemento('campo-data').addEventListener('change', desenharEnergiaDoFormulario);

// Se a energia de hoje mudar (pílula do cabeçalho), os registros de hoje se atualizam.
document.addEventListener('energia-alterada', function () {
  desenharEnergiaDoFormulario();
  desenharLista();
});

desenharOpcoesDeHumor();
prepararFormularioParaCriar();
desenharLista();