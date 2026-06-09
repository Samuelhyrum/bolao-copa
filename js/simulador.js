// ============================================================
//  BOLÃO COPA 2026 — Simulador Mata-Mata
// ============================================================

// Estrutura: 32 times → 16 jogos oitavas → 8 quartas → 4 semis → 2 final → campeão

let bracket = carregar('bracket', criarBracketVazio());
let classificados = carregar('classificados', []);

function criarBracketVazio() {
  // 16 jogos nas oitavas, cada time com { id, nome, bandeira } ou null
  const jogos = {};
  for (let i = 1; i <= 16; i++) jogos[`O${i}`] = { time1: null, time2: null, vencedor: null };
  for (let i = 1; i <= 8; i++)  jogos[`Q${i}`] = { time1: null, time2: null, vencedor: null };
  for (let i = 1; i <= 4; i++)  jogos[`S${i}`] = { time1: null, time2: null, vencedor: null };
  for (let i = 1; i <= 2; i++)  jogos[`F${i}`] = { time1: null, time2: null, vencedor: null };
  jogos['FINAL'] = { time1: null, time2: null, vencedor: null };
  return jogos;
}

function init() {
  carregarClassificados();
  renderBracket();
  renderClassificadosLista();
}

function carregarClassificados() {
  // Carrega classificados da fase de grupos (se disponível)
  const resultados = carregar('resultados', {});
  const lista = [];

  Object.entries(GRUPOS).forEach(([g, grupo]) => {
    const stats = calcularClassificacaoGrupo(g, resultados);
    if (stats[0]) lista.push({ ...stats[0], grupo: g, posicao: 1 });
    if (stats[1]) lista.push({ ...stats[1], grupo: g, posicao: 2 });
    if (stats[2]) lista.push({ ...stats[2], grupo: g, posicao: 3 });
  });

  classificados = lista;
}

function calcularClassificacaoGrupo(g, resultados) {
  const grupo = GRUPOS[g];
  const stats = {};

  grupo.selecoes.forEach(s => {
    stats[s.id] = { ...s, pontos: 0, jogos: 0, sg: 0, gp: 0 };
  });

  grupo.jogos.forEach(j => {
    const res = resultados[j.id];
    if (!res || res.g1 === '' || res.g2 === '') return;
    const g1 = parseInt(res.g1), g2 = parseInt(res.g2);
    stats[j.time1].gp += g1; stats[j.time1].sg += g1 - g2; stats[j.time1].jogos++;
    stats[j.time2].gp += g2; stats[j.time2].sg += g2 - g1; stats[j.time2].jogos++;
    if (g1 > g2) { stats[j.time1].pontos += 3; }
    else if (g2 > g1) { stats[j.time2].pontos += 3; }
    else { stats[j.time1].pontos++; stats[j.time2].pontos++; }
  });

  return Object.values(stats).sort((a, b) => b.pontos - a.pontos || b.sg - a.sg || b.gp - a.gp);
}

function renderClassificadosLista() {
  const el = document.getElementById('lista-classificados');
  if (!el) return;

  // 8 terceiros colocados (melhores)
  const terceiros = classificados.filter(c => c.posicao === 3)
    .sort((a, b) => b.pontos - a.pontos || b.sg - a.sg).slice(0, 8);

  const grupos = Object.keys(GRUPOS);

  el.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px">
      ${grupos.map(g => {
    const p1 = classificados.find(c => c.grupo === g && c.posicao === 1);
    const p2 = classificados.find(c => c.grupo === g && c.posicao === 2);
    return `
          <div style="background:var(--cinza-bg);border-radius:6px;padding:12px">
            <div style="font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:0.85rem;
                        color:var(--verde);text-transform:uppercase;margin-bottom:8px">Grupo ${g}</div>
            ${p1 ? `<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:0.88rem">
              <span class="posicao-badge pos-1">1</span><img class="bandeira-pequena" src="${p1.bandeira}" alt="${p1.nome}"> ${p1.nome}
              <button onclick="adicionarAoBracket('${p1.id}','${p1.nome}','${p1.bandeira}')"
                class="btn btn-verde" style="padding:2px 8px;font-size:0.75rem;margin-left:auto">+</button>
            </div>` : '<div style="color:var(--cinza-texto);font-size:0.85rem;margin-bottom:4px">1º — ?</div>'}
            ${p2 ? `<div style="display:flex;align-items:center;gap:6px;font-size:0.88rem">
              <span class="posicao-badge pos-2">2</span><img class="bandeira-pequena" src="${p2.bandeira}" alt="${p2.nome}"> ${p2.nome}
              <button onclick="adicionarAoBracket('${p2.id}','${p2.nome}','${p2.bandeira}')"
                class="btn btn-verde" style="padding:2px 8px;font-size:0.75rem;margin-left:auto">+</button>
            </div>` : '<div style="color:var(--cinza-texto);font-size:0.85rem">2º — ?</div>'}
          </div>
        `;
  }).join('')}
    </div>
    ${terceiros.length > 0 ? `
      <div style="margin-top:16px">
        <div style="font-family:'Barlow Condensed',sans-serif;font-weight:700;color:var(--amarelo);
                    font-size:0.9rem;text-transform:uppercase;margin-bottom:8px">
          🏆 Melhores 3ºs colocados (8 vagas)
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${terceiros.map(t => `
            <button onclick="adicionarAoBracket('${t.id}','${t.nome}','${t.bandeira}')"
                    style="display:flex;align-items:center;gap:6px;background:var(--branco);
                           border:1px solid var(--cinza-borda);border-radius:4px;padding:5px 10px;
                           cursor:pointer;font-size:0.85rem;font-weight:600">
              <img class="bandeira-pequena" src="${t.bandeira}" alt="${t.nome}"> ${t.nome} <span style="color:var(--verde)">+</span>
            </button>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

function adicionarAoBracket(id, nome, bandeira) {
  // Encontra próximo slot vazio nas oitavas
  const time = { id, nome, bandeira };
  for (let i = 1; i <= 16; i++) {
    const chave = `O${i}`;
    if (!bracket[chave].time1) { bracket[chave].time1 = time; salvar('bracket', bracket); renderBracket(); return; }
    if (!bracket[chave].time2) { bracket[chave].time2 = time; salvar('bracket', bracket); renderBracket(); return; }
  }
  alert('Todas as vagas das oitavas estão preenchidas!');
}

function renderBracket() {
  const el = document.getElementById('bracket-container');
  if (!el) return;

  // Propagar vencedores para próximas fases
  propagarVencedores();

  const rodadas = [
    { titulo: 'Oitavas', jogos: Array.from({ length: 16 }, (_, i) => `O${i + 1}`) },
    { titulo: 'Quartas', jogos: Array.from({ length: 8 }, (_, i) => `Q${i + 1}`) },
    { titulo: 'Semifinal', jogos: Array.from({ length: 4 }, (_, i) => `S${i + 1}`) },
    { titulo: 'Final', jogos: Array.from({ length: 2 }, (_, i) => `F${i + 1}`) },
  ];

  el.innerHTML = `
    <div class="bracket">
      ${rodadas.map(r => `
        <div class="bracket-round">
          <div class="round-title">${r.titulo}</div>
          ${r.jogos.map(k => renderMatch(k)).join('')}
        </div>
      `).join('')}

      <div class="bracket-round" style="min-width:120px">
        <div class="round-title">Campeão</div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%">
          ${bracket['FINAL'].vencedor ? `
            <div class="campeao-box">
              <div class="trofeu">🏆</div>
              <img class="bandeira" src="${bracket['FINAL'].vencedor.bandeira}" alt="${bracket['FINAL'].vencedor.nome}" style="width:48px;height:36px;border-radius:3px">
              <div class="campeao-nome">${bracket['FINAL'].vencedor.nome}</div>
              <div class="campeao-label">Campeã</div>
            </div>
          ` : `
            <div class="campeao-box" style="opacity:0.4">
              <div class="trofeu">🏆</div>
              <div class="campeao-nome">?</div>
              <div class="campeao-label">Campeã</div>
            </div>
          `}
        </div>
      </div>
    </div>
  `;
}

function renderMatch(chave) {
  const m = bracket[chave];
  const t1 = m.time1;
  const t2 = m.time2;

  return `
    <div class="bracket-match">
      <div class="bracket-time ${m.vencedor?.id === t1?.id ? 'vencedor' : ''}"
           onclick="${t1 && t2 ? `escolherVencedor('${chave}',0)` : ''}">
        ${t1 ? `<img class="bandeira-pequena" src="${t1.bandeira}" alt="${t1.nome}"><span>${t1.nome}</span>` : '<span style="color:var(--cinza-borda)">—</span>'}
        ${m.vencedor?.id === t1?.id ? '<span class="placar" style="color:var(--verde)">✓</span>' : ''}
      </div>
      <div class="bracket-time ${m.vencedor?.id === t2?.id ? 'vencedor' : ''}"
           onclick="${t1 && t2 ? `escolherVencedor('${chave}',1)` : ''}">
        ${t2 ? `<img class="bandeira-pequena" src="${t2.bandeira}" alt="${t2.nome}"><span>${t2.nome}</span>` : '<span style="color:var(--cinza-borda)">—</span>'}
        ${m.vencedor?.id === t2?.id ? '<span class="placar" style="color:var(--verde)">✓</span>' : ''}
      </div>
    </div>
  `;
}

function escolherVencedor(chave, idx) {
  const m = bracket[chave];
  if (!m.time1 || !m.time2) return;
  m.vencedor = idx === 0 ? m.time1 : m.time2;
  salvar('bracket', bracket);
  renderBracket();
}

function propagarVencedores() {
  // Oitavas → Quartas
  for (let i = 0; i < 8; i++) {
    const q = `Q${i + 1}`;
    bracket[q].time1 = bracket[`O${i * 2 + 1}`].vencedor || null;
    bracket[q].time2 = bracket[`O${i * 2 + 2}`].vencedor || null;
    if (bracket[q].time1?.id !== bracket[q].vencedor?.id && bracket[q].time2?.id !== bracket[q].vencedor?.id) {
      bracket[q].vencedor = null;
    }
  }
  // Quartas → Semis
  for (let i = 0; i < 4; i++) {
    const s = `S${i + 1}`;
    bracket[s].time1 = bracket[`Q${i * 2 + 1}`].vencedor || null;
    bracket[s].time2 = bracket[`Q${i * 2 + 2}`].vencedor || null;
    if (bracket[s].time1?.id !== bracket[s].vencedor?.id && bracket[s].time2?.id !== bracket[s].vencedor?.id) {
      bracket[s].vencedor = null;
    }
  }
  // Semis → Finais
  for (let i = 0; i < 2; i++) {
    const f = `F${i + 1}`;
    bracket[f].time1 = bracket[`S${i * 2 + 1}`].vencedor || null;
    bracket[f].time2 = bracket[`S${i * 2 + 2}`].vencedor || null;
    if (bracket[f].time1?.id !== bracket[f].vencedor?.id && bracket[f].time2?.id !== bracket[f].vencedor?.id) {
      bracket[f].vencedor = null;
    }
  }
  // Final
  bracket['FINAL'].time1 = bracket['F1'].vencedor || null;
  bracket['FINAL'].time2 = bracket['F2'].vencedor || null;
  if (bracket['FINAL'].time1?.id !== bracket['FINAL'].vencedor?.id && bracket['FINAL'].time2?.id !== bracket['FINAL'].vencedor?.id) {
    bracket['FINAL'].vencedor = null;
  }
}

function limparBracket() {
  bracket = criarBracketVazio();
  salvar('bracket', bracket);
  renderBracket();
}

function preencherAleatorio() {
  bracket = criarBracketVazio();
  const todasSelecoes = Object.values(GRUPOS).flatMap(g => g.selecoes);
  const embaralhadas = todasSelecoes.sort(() => Math.random() - 0.5).slice(0, 32);

  for (let i = 0; i < 16; i++) {
    bracket[`O${i + 1}`].time1 = embaralhadas[i * 2] || null;
    bracket[`O${i + 1}`].time2 = embaralhadas[i * 2 + 1] || null;
  }

  salvar('bracket', bracket);
  renderBracket();
}


function renderSelector() {
  const grid = document.getElementById('selector-grid');

  grid.innerHTML = Object.entries(GRUPOS).map(([grupo, dados]) => `
    <div class="selector-card">

      <div class="selector-card-header">
        Grupo ${grupo}
      </div>

      <div class="selector-team-header">
        <span>Seleção</span>

        <div class="pos-labels">
          <span>1º</span>
          <span>2º</span>
          <span>3º</span>
        </div>
      </div>

      ${dados.selecoes.map((time, idx) => `
        <div class="selector-team-row">

          <div class="team-flag-name">
            <img src="${time.bandeira}">
            <span>${time.nome}</span>
          </div>

          <div class="pos-circles">

            <div class="pos-circle"></div>
            <div class="pos-circle"></div>
            <div class="pos-circle"></div>

          </div>

        </div>
      `).join('')}

    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', () => {

  renderSelector();

  renderBracket();

});
