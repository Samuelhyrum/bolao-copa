// ============================================================
//  BOLÃO COPA 2026 — Tabela de Grupos
// ============================================================

let resultados = carregar('resultados', {});
let grupoAtivo = 'A';
let modoEdicao = false;
let adminLogado = false;

function init() {
  adminLogado = usuarioEhAdmin();
  modoEdicao = adminLogado;
  configurarPermissoesAdmin();
  renderTabs();
  renderGrupo(grupoAtivo);
  updateBotaoEdicao();
}

function configurarPermissoesAdmin() {
  const acoesAdmin = document.getElementById('acoes-admin');
  const subtitulo = document.getElementById('subtitulo-tabela');

  if (acoesAdmin) acoesAdmin.hidden = !adminLogado;
  if (subtitulo) {
    subtitulo.textContent = adminLogado
      ? 'Insira os resultados reais dos jogos para atualizar a classificacao automaticamente.'
      : 'Acompanhe a classificacao dos grupos. Apenas o usuario admin pode editar os resultados reais.';
  }
}

function renderTabs() {
  const container = document.getElementById('tabs-grupos');
  container.innerHTML = Object.keys(GRUPOS).map(g => `
    <button class="tab-btn ${g === grupoAtivo ? 'active' : ''}"
            onclick="mudarGrupo('${g}')">Grupo ${g}</button>
  `).join('');
}

function mudarGrupo(g) {
  grupoAtivo = g;
  renderTabs();
  renderGrupo(g);
}

function renderGrupo(g) {
  const grupo = GRUPOS[g];
  const classificacao = calcularClassificacao(g);
  const el = document.getElementById('conteudo-grupo');

  const rodadas = [1, 2, 3];

  document.getElementById('nota-edicao').textContent = adminLogado
    ? (modoEdicao
      ? 'Modo admin ativo. Altere os placares reais e eles serao usados para calcular a tabela.'
      : 'Edicao oculta. Use o botao acima para voltar a editar os resultados reais.')
    : 'Resultados reais dos jogos da COPA DO MUNDO 2026.';

  el.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 360px;gap:24px;align-items:start">
      <div>
        <table class="tabela-grupo">
          <thead>
            <tr>
              <th>Seleção</th>
              <th>P</th><th>J</th><th>V</th><th>E</th><th>D</th>
              <th>GP</th><th>GC</th><th>SG</th><th>%</th>
            </tr>
          </thead>
          <tbody>
            ${classificacao.map((s, i) => `
              <tr>
                <td>
                  <div class="selecao-nome">
                    <span class="posicao-badge pos-${i + 1}">${i + 1}</span>
                    <img class="bandeira" src="${s.bandeira}" alt="${s.nome}">
                    ${s.nome}
                  </div>
                </td>
                <td><strong>${s.pontos}</strong></td>
                <td>${s.jogos}</td>
                <td>${s.vitorias}</td>
                <td>${s.empates}</td>
                <td>${s.derrotas}</td>
                <td>${s.gp}</td>
                <td>${s.gc}</td>
                <td>${s.sg > 0 ? '+' : ''}${s.sg}</td>
                <td>${s.jogos > 0 ? Math.round((s.pontos / (s.jogos * 3)) * 100) : 0}%</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div>
        ${rodadas.map(r => `
          <div style="margin-bottom:16px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:0.85rem;
                        text-transform:uppercase;color:var(--cinza-texto);margin-bottom:8px;
                        display:flex;align-items:center;gap:8px">
              <span style="background:var(--verde);color:#fff;border-radius:3px;padding:1px 8px">${r}ª Rodada</span>
            </div>
            ${grupo.jogos.filter(j => j.rodada === r).map(j => renderJogo(j, g)).join('')}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderJogoAntigo(jogo, grupo) {
  const t1 = getSelecao(jogo.time1);
  const t2 = getSelecao(jogo.time2);
  const res = resultados[jogo.id] || { g1: '', g2: '' };
  const temResultado = res.g1 !== '' && res.g2 !== '';
  const placarTexto = temResultado ? `${res.g1} x ${res.g2}` : '- x -';

  return `
    <div class="jogo-card">
      <div class="jogo-info-header">${jogo.estadio} • ${jogo.data} • ${jogo.hora}</div>
      <div class="jogo-times-container">
        <div class="time-item">
          <img class="bandeira-media" src="${t1.bandeira}" alt="${t1.nome}">
          <span class="time-nome">${t1.nome}</span>
        </div>
        <div class="jogo-placar">
          ${adminLogado && modoEdicao ? `
            <input class="placar-input" type="number" min="0" max="99"
                   value="${res.g1}"
                   onchange="salvarResultado('${jogo.id}', 'g1', this.value, '${grupo}')"
                   placeholder="-">
            <span class="vs-sep">×</span>
            <input class="placar-input" type="number" min="0" max="99"
                   value="${res.g2}"
                   onchange="salvarResultado('${jogo.id}', 'g2', this.value, '${grupo}')"
                   placeholder="-">
          ` : `
            <span class="placar-oculto">— × —</span>
          `}
        </div>
        <div class="time-item">
          <img class="bandeira-media" src="${t2.bandeira}" alt="${t2.nome}">
          <span class="time-nome">${t2.nome}</span>
        </div>
      </div>
    </div>
  `;
}


function renderJogo(jogo, grupo) {
  const t1 = getSelecao(jogo.time1);
  const t2 = getSelecao(jogo.time2);
  const res = resultados[jogo.id] || { g1: '', g2: '' };
  const temResultado = res.g1 !== '' && res.g2 !== '';
  const placarTexto = temResultado ? `${res.g1} x ${res.g2}` : '- x -';

  return `
    <div class="jogo-card">
      <div class="jogo-info-header">${jogo.estadio} - ${jogo.data} - ${jogo.hora}</div>
      <div class="jogo-times-container">
        <div class="time-item">
          <img class="bandeira-media" src="${t1.bandeira}" alt="${t1.nome}">
          <span class="time-nome">${t1.nome}</span>
        </div>
        <div class="jogo-placar">
          ${adminLogado && modoEdicao ? `
            <input class="placar-input" type="number" min="0" max="99"
                   value="${res.g1}"
                   onchange="salvarResultado('${jogo.id}', 'g1', this.value, '${grupo}')"
                   placeholder="-">
            <span class="vs-sep">x</span>
            <input class="placar-input" type="number" min="0" max="99"
                   value="${res.g2}"
                   onchange="salvarResultado('${jogo.id}', 'g2', this.value, '${grupo}')"
                   placeholder="-">
          ` : `
            <span class="placar-oculto">${placarTexto}</span>
          `}
        </div>
        <div class="time-item">
          <img class="bandeira-media" src="${t2.bandeira}" alt="${t2.nome}">
          <span class="time-nome">${t2.nome}</span>
        </div>
      </div>
    </div>
  `;
}

function salvarResultado(jogoId, campo, valor, grupo) {

  if (!usuarioEhAdmin()) return;

  if (!resultados[jogoId]) {
    resultados[jogoId] = {
      g1: '',
      g2: '',
      grupo: grupo
    };
  }

  resultados[jogoId][campo] =
    valor === '' ? '' : parseInt(valor);

  salvar('resultados', resultados);

  renderGrupo(grupoAtivo);
}

function toggleEdicao() {
  if (!adminLogado) return;
  modoEdicao = !modoEdicao;
  renderGrupo(grupoAtivo);
  updateBotaoEdicao();
}

function updateBotaoEdicao() {
  const btn = document.getElementById('btn-toggle-edicao');
  if (!btn) return;
  btn.textContent = modoEdicao ? 'Ocultar edicao' : 'Mostrar edicao';
}

function calcularClassificacao(g) {
  const grupo = GRUPOS[g];
  const stats = {};

  grupo.selecoes.forEach(s => {
    stats[s.id] = { ...s, pontos: 0, jogos: 0, vitorias: 0, empates: 0, derrotas: 0, gp: 0, gc: 0, sg: 0 };
  });

  grupo.jogos.forEach(j => {
    const res = resultados[j.id];
    if (!res || res.g1 === '' || res.g2 === '') return;

    const g1 = parseInt(res.g1);
    const g2 = parseInt(res.g2);
    const s1 = stats[j.time1];
    const s2 = stats[j.time2];

    s1.jogos++; s2.jogos++;
    s1.gp += g1; s1.gc += g2; s1.sg += g1 - g2;
    s2.gp += g2; s2.gc += g1; s2.sg += g2 - g1;

    if (g1 > g2) {
      s1.vitorias++; s1.pontos += 3;
      s2.derrotas++;
    } else if (g1 < g2) {
      s2.vitorias++; s2.pontos += 3;
      s1.derrotas++;
    } else {
      s1.empates++; s1.pontos++;
      s2.empates++; s2.pontos++;
    }
  });

  return Object.values(stats).sort((a, b) =>
    b.pontos - a.pontos || b.sg - a.sg || b.gp - a.gp
  );
}

function limparGrupo() {

  if (!usuarioEhAdmin()) return;

  Object.keys(resultados).forEach(jogoId => {

    if (resultados[jogoId].grupo === grupoAtivo) {
      delete resultados[jogoId];
    }

  });

  salvar('resultados', resultados);

  renderGrupo(grupoAtivo);
}

function limparTudo() {

  if (!usuarioEhAdmin()) return;

  resultados = {};

  salvar('resultados', resultados);

  renderGrupo(grupoAtivo);
}

document.addEventListener('DOMContentLoaded', init);
