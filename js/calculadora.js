let usuarioLogado = obterUsuarioLogado();
let palpites = carregar('palpites', {});
let grupoAtivo = 'A';

function getUsuarioId() {
  return String(usuarioLogado?.id || usuarioLogado?.nome || usuarioLogado?.Nome);
}

function init() {
  usuarioLogado = verificarAutenticacao();

  renderTabs();
  renderGrupoPalpites(grupoAtivo);
}

function renderTabs() {
  const container = document.getElementById('tabs-grupos');

  container.innerHTML = Object.keys(GRUPOS).map(g => `
    <button class="tab-btn ${g === grupoAtivo ? 'active' : ''}"
            onclick="mudarGrupo('${g}')">
      Grupo ${g}
    </button>
  `).join('');
}

function mudarGrupo(g) {
  grupoAtivo = g;
  renderTabs();
  renderGrupoPalpites(g);
}

function renderGrupoPalpites(g) {
  const grupo = GRUPOS[g];
  const usuarioId = getUsuarioId();
  const meusPalpites = palpites[usuarioId] || {};

  const el = document.getElementById('conteudo-grupo');

  el.innerHTML = grupo.jogos.map(jogo => {
    const t1 = getSelecao(jogo.time1);
    const t2 = getSelecao(jogo.time2);
    const p = meusPalpites[jogo.id] || { g1: '', g2: '' };

    return `
      <div class="jogo-card">
        <div class="jogo-info-header">
          ${jogo.estadio} • ${jogo.data} • ${jogo.hora}
        </div>

        <div class="jogo-times-container">
          <div class="time-item">
            <img class="bandeira-media" src="${t1.bandeira}" alt="${t1.nome}">
            <span class="time-nome">${t1.nome}</span>
          </div>

          <div class="jogo-placar">
            <input class="placar-input" type="number" min="0" max="99"
                   value="${p.g1}"
                   onchange="salvarPalpite('${jogo.id}', 'g1', this.value)"
                   placeholder="-">

            <span class="vs-sep">×</span>

            <input class="placar-input" type="number" min="0" max="99"
                   value="${p.g2}"
                   onchange="salvarPalpite('${jogo.id}', 'g2', this.value)"
                   placeholder="-">
          </div>

          <div class="time-item">
            <img class="bandeira-media" src="${t2.bandeira}" alt="${t2.nome}">
            <span class="time-nome">${t2.nome}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function salvarPalpite(jogoId, campo, valor) {
  const usuarioId = getUsuarioId();

  if (!palpites[usuarioId]) {
    palpites[usuarioId] = {};
  }

  if (!palpites[usuarioId][jogoId]) {
    palpites[usuarioId][jogoId] = { g1: '', g2: '' };
  }

  palpites[usuarioId][jogoId][campo] =
    valor === '' ? '' : parseInt(valor);

  salvar('palpites', palpites);
}

function limparGrupo() {
  const usuarioId = getUsuarioId();

  if (!palpites[usuarioId]) return;

  GRUPOS[grupoAtivo].jogos.forEach(jogo => {
    delete palpites[usuarioId][jogo.id];
  });

  salvar('palpites', palpites);
  renderGrupoPalpites(grupoAtivo);
}

function limparTudo() {
  const usuarioId = getUsuarioId();

  if (!confirm('Limpar todos os seus palpites?')) return;

  delete palpites[usuarioId];

  salvar('palpites', palpites);
  renderGrupoPalpites(grupoAtivo);
}

document.addEventListener('DOMContentLoaded', init);