# ⚽ Bolão Copa do Mundo 2026

Projeto de bolão interativo para a Copa do Mundo 2026 (EUA, Canadá e México).

## Estrutura

```
bolao-copa/
├── index.html          → Página inicial com stats e countdown
├── tabela.html         → Tabela de grupos com inserção de resultados
├── simulador.html      → Chaveamento mata-mata interativo
├── calculadora.html    → Pontuação dos participantes
│
├── css/
│   └── style.css       → Todos os estilos (variáveis, componentes)
│
└── js/
    ├── dados.js        → Dados base: grupos, seleções, jogos, pontuação
    ├── tabela.js       → Lógica da tabela de grupos
    ├── simulador.js    → Lógica do mata-mata / bracket
    └── calculadora.js  → Lógica de participantes e pontuação
```

## Como usar

Abra `index.html` no navegador. Não precisa de servidor — tudo roda localmente.

Os dados são salvos no `localStorage` do navegador.

## Funcionalidades

### Tabela de Grupos
- 12 grupos (A–L) com 4 seleções cada
- Inserção de placar por jogo
- Classificação calculada automaticamente (pontos, SG, gols)
- Tabs para navegar entre grupos

### Simulador Mata-Mata
- Chaveamento de 32 times (oitavas → quartas → semis → final → campeão)
- Adicione times dos grupos classificados ou preencha aleatoriamente
- Clique no time para avançá-lo de fase

### Calculadora de Pontos
- Cadastro de participantes
- Registro de palpites por jogo
- Cálculo automático de pontuação:
  - Placar exato: 5 pts
  - Acertou vencedor/empate: 3 pts
  - Gols de 1 time: 2 pts
  - Fase do mata-mata: 4 pts
  - Campeão: 15 pts

## Personalizações comuns

### Trocar seleções/grupos
Edite o objeto `GRUPOS` em `js/dados.js`.

### Mudar pontuação
Edite o objeto `PONTUACAO` em `js/dados.js`.

### Estilo / cores
Edite as variáveis CSS no topo de `css/style.css`.
