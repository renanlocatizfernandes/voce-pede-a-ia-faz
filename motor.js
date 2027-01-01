// As regras do jogo, sem tela, som nem teclado. Mesma entrada, mesmo resultado.
export const LARGURA = 800, ALTURA = 400, CHAO = 320;
export const QUADRO = 1 / 60;
const LADO = 40, GRAVIDADE = 2600, PULO = -900;

// Sorteio com semente, para uma partida poder ser repetida nos testes.
const sortear = (j) => {
  j.semente = (j.semente + 0x6d2b79f5) | 0;
  let t = Math.imul(j.semente ^ (j.semente >>> 15), 1 | j.semente);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const novoJogo = (semente = 1) => ({
  semente: semente | 0, fase: 'pronto', tempo: 0, pontos: 0, velocidade: 320, proximo: 1.2,
  jogador: { x: 120, y: CHAO - LADO, vy: 0, lado: LADO }, blocos: [],
});

export function apertar(j) {
  if (j.fase === 'pronto') j.fase = 'jogando';
  if (j.fase === 'jogando' && j.jogador.y >= CHAO - LADO) j.jogador.vy = PULO;
}

export function avancar(j, dt = QUADRO) {
  if (j.fase !== 'jogando') return j;
  const p = j.jogador;
  j.tempo += dt;
  j.velocidade = Math.min(620, 320 + j.tempo * 6);
  p.vy += GRAVIDADE * dt;
  p.y = Math.min(CHAO - LADO, p.y + p.vy * dt);
  if (p.y === CHAO - LADO) p.vy = 0;
  if ((j.proximo -= dt) <= 0) {
    j.blocos.push({ x: LARGURA + 20, l: 24 + Math.round(sortear(j) * 26), a: 34 + Math.round(sortear(j) * 44), contou: false });
    j.proximo = 1.05 + sortear(j) * 0.9;
  }
  for (const b of j.blocos) {
    b.x -= j.velocidade * dt;
    // 4 de folga: encostar de raspão não conta.
    if (p.x + LADO - 4 > b.x && p.x + 4 < b.x + b.l && p.y + LADO - 4 > CHAO - b.a) j.fase = 'fim';
    if (!b.contou && b.x + b.l < p.x) { b.contou = true; j.pontos++; }
  }
  j.blocos = j.blocos.filter((b) => b.x + b.l > -20);
  return j;
}
