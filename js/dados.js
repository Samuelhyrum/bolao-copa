// ============================================================
//  BOLÃO COPA 2026 — Dados Base
// ============================================================

const GRUPOS = {
  A: {
    nome: 'Grupo A',
    selecoes: [
      { id: 'MEX', nome: 'México', bandeira: 'https://flagcdn.com/w320/mx.png' },
      { id: 'AFS', nome: 'África do Sul', bandeira: 'https://flagcdn.com/w320/za.png' },
      { id: 'COR', nome: 'Coreia do Sul', bandeira: 'https://flagcdn.com/w320/kr.png' },
      { id: 'TCH', nome: 'Rep. Tcheca', bandeira: 'https://flagcdn.com/w320/cz.png' },
    ],
    jogos: [
      { id: 'A1', rodada: 1, time1: 'MEX', time2: 'AFS', data: '11/06', hora: '16:00', estadio: 'Azteca' },
      { id: 'A2', rodada: 1, time1: 'COR', time2: 'TCH', data: '11/06', hora: '23:00', estadio: 'Akron' },
      { id: 'A3', rodada: 2, time1: 'MEX', time2: 'COR', data: '18/06', hora: '22:00', estadio: 'Estádio Akron' },
      { id: 'A4', rodada: 2, time1: 'TCH', time2: 'AFS', data: '18/06', hora: '13:00', estadio: 'Mercedes-Benz Stadium' },
      { id: 'A5', rodada: 3, time1: 'MEX', time2: 'TCH', data: '26/06', hora: '20:00', estadio: 'Estádio Azteca' },
      { id: 'A6', rodada: 3, time1: 'AFS', time2: 'COR', data: '26/06', hora: '20:00', estadio: 'Estádio Akron' },
    ]
  },
  B: {
    nome: 'Grupo B',
    selecoes: [
      { id: 'CAN', nome: 'Canadá', bandeira: 'https://flagcdn.com/w320/ca.png' },
      { id: 'BOS', nome: 'Bósnia e Herzegovina', bandeira: 'https://flagcdn.com/w320/ba.png' },
      { id: 'CAT', nome: 'Catar', bandeira: 'https://flagcdn.com/w320/qa.png' },
      { id: 'SUI', nome: 'Suíça', bandeira: 'https://flagcdn.com/w320/ch.png' },
    ],
    jogos: [
      { id: 'B1', rodada: 1, time1: 'CAN', time2: 'BOS', data: '12/06', hora: '16:00', estadio: 'Toronto Field' },
      { id: 'B2', rodada: 1, time1: 'CAT', time2: 'SUI', data: '13/06', hora: '16:00', estadio: 'Santa Clara' },
      { id: 'B3', rodada: 2, time1: 'CAN', time2: 'CAT', data: '18/06', hora: '19:00', estadio: 'BC Place' },
      { id: 'B4', rodada: 2, time1: 'SUI', time2: 'BOS', data: '18/06', hora: '16:00', estadio: 'SoFi Stadium' },
      { id: 'B5', rodada: 3, time1: 'CAN', time2: 'SUI', data: '26/06', hora: '20:00', estadio: 'BC Place' },
      { id: 'B6', rodada: 3, time1: 'BOS', time2: 'CAT', data: '26/06', hora: '20:00', estadio: 'SoFi Stadium' },
    ]
  },
  C: {
    nome: 'Grupo C',
    selecoes: [
      { id: 'BRA', nome: 'Brasil', bandeira: 'https://flagcdn.com/w320/br.png' },
      { id: 'MAR', nome: 'Marrocos', bandeira: 'https://flagcdn.com/w320/ma.png' },
      { id: 'HAI', nome: 'Haiti', bandeira: 'https://flagcdn.com/w320/ht.png' },
      { id: 'ESC', nome: 'Escócia', bandeira: 'https://flagcdn.com/w320/gb-sct.png' },
    ],
    jogos: [
      { id: 'C1', rodada: 1, time1: 'BRA', time2: 'MAR', data: '12/06', hora: '13:00', estadio: 'SoFi Stadium' },
      { id: 'C2', rodada: 1, time1: 'HAI', time2: 'ESC', data: '12/06', hora: '19:00', estadio: 'MetLife' },
      { id: 'C3', rodada: 2, time1: 'BRA', time2: 'HAI', data: '19/06', hora: '21:30', estadio: 'Lincoln Financial Field' },
      { id: 'C4', rodada: 2, time1: 'ESC', time2: 'MAR', data: '19/06', hora: '19:00', estadio: 'Gillette Stadium' },
      { id: 'C5', rodada: 3, time1: 'BRA', time2: 'ESC', data: '27/06', hora: '20:00', estadio: 'SoFi Stadium' },
      { id: 'C6', rodada: 3, time1: 'MAR', time2: 'HAI', data: '27/06', hora: '20:00', estadio: 'MetLife' },
    ]
  },
  D: {
    nome: 'Grupo D',
    selecoes: [
      { id: 'EUA', nome: 'Estados Unidos', bandeira: 'https://flagcdn.com/w320/us.png' },
      { id: 'PAR', nome: 'Paraguai', bandeira: 'https://flagcdn.com/w320/py.png' },
      { id: 'AUS', nome: 'Austrália', bandeira: 'https://flagcdn.com/w320/au.png' },
      { id: 'TUR', nome: 'Turquia', bandeira: 'https://flagcdn.com/w320/tr.png' },
    ],
    jogos: [
      { id: 'D1', rodada: 1, time1: 'EUA', time2: 'PAR', data: '13/06', hora: '13:00', estadio: 'MetLife' },
      { id: 'D2', rodada: 1, time1: 'AUS', time2: 'TUR', data: '13/06', hora: '19:00', estadio: 'SoFi Stadium' },
      { id: 'D3', rodada: 2, time1: 'EUA', time2: 'AUS', data: '19/06', hora: '12:00', estadio: 'Lumen Field' },
      { id: 'D4', rodada: 2, time1: 'TUR', time2: 'PAR', data: '20/06', hora: '00:00', estadio: 'Levi\'s Stadium' },
      { id: 'D5', rodada: 3, time1: 'EUA', time2: 'TUR', data: '27/06', hora: '20:00', estadio: 'MetLife' },
      { id: 'D6', rodada: 3, time1: 'PAR', time2: 'AUS', data: '27/06', hora: '20:00', estadio: 'Lumen Field' },
    ]
  },
  E: {
    nome: 'Grupo E',
    selecoes: [
      { id: 'ALE', nome: 'Alemanha', bandeira: 'https://flagcdn.com/w320/de.png' },
      { id: 'CUR', nome: 'Curaçau', bandeira: 'https://flagcdn.com/w320/cw.png' },
      { id: 'CDI', nome: 'Costa do Marfim', bandeira: 'https://flagcdn.com/w320/ci.png' },
      { id: 'EQU', nome: 'Equador', bandeira: 'https://flagcdn.com/w320/ec.png' },
    ],
    jogos: [
      { id: 'E1', rodada: 1, time1: 'ALE', time2: 'CUR', data: '14/06', hora: '16:00', estadio: 'Dallas' },
      { id: 'E2', rodada: 1, time1: 'CDI', time2: 'EQU', data: '14/06', hora: '19:00', estadio: 'Atlanta' },
      { id: 'E3', rodada: 2, time1: 'ALE', time2: 'CDI', data: '20/06', hora: '17:00', estadio: 'BMO Field' },
      { id: 'E4', rodada: 2, time1: 'EQU', time2: 'CUR', data: '20/06', hora: '21:00', estadio: 'Arrowhead Stadium' },
      { id: 'E5', rodada: 3, time1: 'ALE', time2: 'EQU', data: '28/06', hora: '20:00', estadio: 'BMO Field' },
      { id: 'E6', rodada: 3, time1: 'CUR', time2: 'CDI', data: '28/06', hora: '20:00', estadio: 'Arrowhead Stadium' },
    ]
  },
  F: {
    nome: 'Grupo F',
    selecoes: [
      { id: 'HOL', nome: 'Holanda', bandeira: 'https://flagcdn.com/w320/nl.png' },
      { id: 'JAP', nome: 'Japão', bandeira: 'https://flagcdn.com/w320/jp.png' },
      { id: 'SWE', nome: 'Suécia', bandeira: 'https://flagcdn.com/w320/se.png' },
      { id: 'TUN', nome: 'Tunísia', bandeira: 'https://flagcdn.com/w320/tn.png' },
    ],
    jogos: [
      { id: 'F1', rodada: 1, time1: 'HOL', time2: 'SWE', data: '14/06', hora: '13:00', estadio: 'Miami' },
      { id: 'F2', rodada: 1, time1: 'JAP', time2: 'TUN', data: '14/06', hora: '22:00', estadio: 'Seattle' },
      { id: 'F3', rodada: 2, time1: 'HOL', time2: 'SWE', data: '20/06', hora: '12:00', estadio: 'NRG Stadium' },
      { id: 'F4', rodada: 2, time1: 'TUN', time2: 'JAP', data: '21/06', hora: '01:00', estadio: 'Estádio Monterrey' },
      { id: 'F5', rodada: 3, time1: 'HOL', time2: 'TUN', data: '28/06', hora: '20:00', estadio: 'NRG Stadium' },
      { id: 'F6', rodada: 3, time1: 'JAP', time2: 'SWE', data: '28/06', hora: '20:00', estadio: 'Estádio Monterrey' },
    ]
  },
  G: {
    nome: 'Grupo G',
    selecoes: [
      { id: 'BEL', nome: 'Bélgica', bandeira: 'https://flagcdn.com/w320/be.png' },
      { id: 'EGI', nome: 'Egito', bandeira: 'https://flagcdn.com/w320/eg.png' },
      { id: 'IRA', nome: 'Irã', bandeira: 'https://flagcdn.com/w320/ir.png' },
      { id: 'NZE', nome: 'Nova Zelândia', bandeira: 'https://flagcdn.com/w320/nz.png' },
    ],
    jogos: [
      { id: 'G1', rodada: 1, time1: 'BEL', time2: 'EGI', data: '15/06', hora: '20:00', estadio: 'SoFi Stadium' },
      { id: 'G2', rodada: 1, time1: 'IRA', time2: 'NZE', data: '15/06', hora: '16:00', estadio: 'Seattle' },
      { id: 'G3', rodada: 2, time1: 'BEL', time2: 'IRA', data: '21/06', hora: '12:00', estadio: 'SoFi Stadium' },
      { id: 'G4', rodada: 2, time1: 'NZE', time2: 'EGI', data: '21/06', hora: '18:00', estadio: 'BC Place' },
      { id: 'G5', rodada: 3, time1: 'BEL', time2: 'NZE', data: '29/06', hora: '20:00', estadio: 'SoFi Stadium' },
      { id: 'G6', rodada: 3, time1: 'EGI', time2: 'IRA', data: '29/06', hora: '20:00', estadio: 'BC Place' },
    ]
  },
  H: {
    nome: 'Grupo H',
    selecoes: [
      { id: 'ESP', nome: 'Espanha', bandeira: 'https://flagcdn.com/w320/es.png' },
      { id: 'CVD', nome: 'Cabo Verde', bandeira: 'https://flagcdn.com/w320/cv.png' },
      { id: 'SAU', nome: 'Arábia Saudita', bandeira: 'https://flagcdn.com/w320/sa.png' },
      { id: 'URU', nome: 'Uruguai', bandeira: 'https://flagcdn.com/w320/uy.png' },
    ],
    jogos: [
      { id: 'H1', rodada: 1, time1: 'ESP', time2: 'CVD', data: '16/06', hora: '13:00', estadio: 'MetLife' },
      { id: 'H2', rodada: 1, time1: 'SAU', time2: 'URU', data: '16/06', hora: '19:00', estadio: 'Dallas' },
      { id: 'H3', rodada: 2, time1: 'ESP', time2: 'SAU', data: '21/06', hora: '12:00', estadio: 'Mercedes-Benz Stadium' },
      { id: 'H4', rodada: 2, time1: 'URU', time2: 'CVD', data: '21/06', hora: '18:00', estadio: 'Hard Rock Stadium' },
      { id: 'H5', rodada: 3, time1: 'ESP', time2: 'URU', data: '29/06', hora: '20:00', estadio: 'Mercedes-Benz Stadium' },
      { id: 'H6', rodada: 3, time1: 'CVD', time2: 'SAU', data: '29/06', hora: '20:00', estadio: 'Hard Rock Stadium' },
    ]
  },
  I: {
    nome: 'Grupo I',
    selecoes: [
      { id: 'FRA', nome: 'França', bandeira: 'https://flagcdn.com/w320/fr.png' },
      { id: 'SEN', nome: 'Senegal', bandeira: 'https://flagcdn.com/w320/sn.png' },
      { id: 'IRQ', nome: 'Iraque', bandeira: 'https://flagcdn.com/w320/iq.png' },
      { id: 'NOR', nome: 'Noruega', bandeira: 'https://flagcdn.com/w320/no.png' },
    ],
    jogos: [
      { id: 'I1', rodada: 1, time1: 'FRA', time2: 'SEN', data: '13/06', hora: '16:00', estadio: 'Dallas' },
      { id: 'I2', rodada: 1, time1: 'IRQ', time2: 'NOR', data: '13/06', hora: '22:00', estadio: 'Atlanta' },
      { id: 'I3', rodada: 2, time1: 'FRA', time2: 'IRQ', data: '22/06', hora: '17:00', estadio: 'Lincoln Financial Field' },
      { id: 'I4', rodada: 2, time1: 'NOR', time2: 'SEN', data: '22/06', hora: '20:00', estadio: 'Gillette Stadium' },
      { id: 'I5', rodada: 3, time1: 'FRA', time2: 'NOR', data: '30/06', hora: '20:00', estadio: 'Lincoln Financial Field' },
      { id: 'I6', rodada: 3, time1: 'SEN', time2: 'IRQ', data: '30/06', hora: '20:00', estadio: 'Gillette Stadium' },
    ]
  },
  J: {
    nome: 'Grupo J',
    selecoes: [
      { id: 'ARG', nome: 'Argentina', bandeira: 'https://flagcdn.com/w320/ar.png' },
      { id: 'ALG', nome: 'Argélia', bandeira: 'https://flagcdn.com/w320/dz.png' },
      { id: 'AUT', nome: 'Áustria', bandeira: 'https://flagcdn.com/w320/at.png' },
      { id: 'JOR', nome: 'Jordânia', bandeira: 'https://flagcdn.com/w320/jo.png' },
    ],
    jogos: [
      { id: 'J1', rodada: 1, time1: 'ARG', time2: 'ALG', data: '15/06', hora: '13:00', estadio: 'Miami' },
      { id: 'J2', rodada: 1, time1: 'AUT', time2: 'JOR', data: '15/06', hora: '19:00', estadio: 'Atlanta' },
      { id: 'J3', rodada: 2, time1: 'ARG', time2: 'AUT', data: '22/06', hora: '12:00', estadio: 'Levi\'s Stadium' },
      { id: 'J4', rodada: 2, time1: 'JOR', time2: 'ALG', data: '22/06', hora: '20:00', estadio: 'AT&T Stadium' },
      { id: 'J5', rodada: 3, time1: 'ARG', time2: 'JOR', data: '30/06', hora: '20:00', estadio: 'Levi\'s Stadium' },
      { id: 'J6', rodada: 3, time1: 'ALG', time2: 'AUT', data: '30/06', hora: '20:00', estadio: 'AT&T Stadium' },
    ]
  },
  K: {
    nome: 'Grupo K',
    selecoes: [
      { id: 'POR', nome: 'Portugal', bandeira: 'https://flagcdn.com/w320/pt.png' },
      { id: 'RDC', nome: 'Rep. Dem. Congo', bandeira: 'https://flagcdn.com/w320/cd.png' },
      { id: 'UZB', nome: 'Uzbequistão', bandeira: 'https://flagcdn.com/w320/uz.png' },
      { id: 'COL', nome: 'Colômbia', bandeira: 'https://flagcdn.com/w320/co.png' },
    ],
    jogos: [
      { id: 'K1', rodada: 1, time1: 'POR', time2: 'RDC', data: '14/06', hora: '22:00', estadio: 'Vancouver' },
      { id: 'K2', rodada: 1, time1: 'UZB', time2: 'COL', data: '14/06', hora: '16:00', estadio: 'Kansas City' },
      { id: 'K3', rodada: 2, time1: 'POR', time2: 'UZB', data: '23/06', hora: '14:00', estadio: 'NRG Stadium' },
      { id: 'K4', rodada: 2, time1: 'COL', time2: 'RDC', data: '23/06', hora: '23:00', estadio: 'Estádio Akron' },
      { id: 'K5', rodada: 3, time1: 'POR', time2: 'COL', data: '01/07', hora: '20:00', estadio: 'NRG Stadium' },
      { id: 'K6', rodada: 3, time1: 'RDC', time2: 'UZB', data: '01/07', hora: '20:00', estadio: 'Estádio Akron' },
    ]
  },
  L: {
    nome: 'Grupo L',
    selecoes: [
      { id: 'ING', nome: 'Inglaterra', bandeira: 'https://flagcdn.com/w320/gb-eng.png' },
      { id: 'CRO', nome: 'Croácia', bandeira: 'https://flagcdn.com/w320/hr.png' },
      { id: 'GAN', nome: 'Gana', bandeira: 'https://flagcdn.com/w320/gh.png' },
      { id: 'PAN', nome: 'Panamá', bandeira: 'https://flagcdn.com/w320/pa.png' },
    ],
    jogos: [
      { id: 'L1', rodada: 1, time1: 'ING', time2: 'CRO', data: '16/06', hora: '16:00', estadio: 'Guadalajara' },
      { id: 'L2', rodada: 1, time1: 'GAN', time2: 'PAN', data: '16/06', hora: '22:00', estadio: 'Monterrey' },
      { id: 'L3', rodada: 2, time1: 'ING', time2: 'GAN', data: '23/06', hora: '17:00', estadio: 'Gillette Stadium' },
      { id: 'L4', rodada: 2, time1: 'PAN', time2: 'CRO', data: '23/06', hora: '20:00', estadio: 'BMO Field' },
      { id: 'L5', rodada: 3, time1: 'ING', time2: 'PAN', data: '01/07', hora: '20:00', estadio: 'Gillette Stadium' },
      { id: 'L6', rodada: 3, time1: 'CRO', time2: 'GAN', data: '01/07', hora: '20:00', estadio: 'BMO Field' },
    ]
  },
};

// Pontuação do bolão
const PONTUACAO = {
  acerto_vencedor: 3,       // acertou quem passou (1º ou 2º no grupo)
  acerto_placar_exato: 5,   // acertou o placar exato
  acerto_gols: 2,           // acertou o número de gols de um time
  acerto_fase: 4,           // acertou quem avançou de fase no mata-mata
  acerto_campeao: 15,       // acertou o campeão
};

// Utilitários
function getSelecao(id) {
  for (const g of Object.values(GRUPOS)) {
    const sel = g.selecoes.find(s => s.id === id);
    if (sel) return sel;
  }
  return { id, nome: id, bandeira: '🏳️' };
}

function salvar(chave, valor) {
  localStorage.setItem('bolao_' + chave, JSON.stringify(valor));
}

function carregar(chave, padrao = null) {
  const raw = localStorage.getItem('bolao_' + chave);
  return raw ? JSON.parse(raw) : padrao;
}
