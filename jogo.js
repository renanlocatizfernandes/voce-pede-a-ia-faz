import { ALTURA, CHAO, LARGURA, QUADRO, apertar, avancar, novoJogo } from './motor.js';
import { buscarPedidos, REPO } from './votos.js';

const $ = (id) => document.getElementById(id);
const tela = $('jogo'), c = tela.getContext('2d');
const guardar = { ler: () => { try { return Number(localStorage.getItem('recorde')) || 0; } catch { return 0; } }, gravar: (n) => { try { localStorage.setItem('recorde', n); } catch { /* sem armazenamento, sem recorde */ } } };
const semente = () => (Math.random() * 2 ** 31) | 0;
let j = novoJogo(semente()), recorde = guardar.ler(), antes = 0, sobra = 0, fimEm = 0;

const TINTA = '#1b1b1b', PAPEL = '#ffd83d';
function desenhar() {
  c.fillStyle = PAPEL; c.fillRect(0, 0, LARGURA, ALTURA);
  c.fillStyle = TINTA; c.fillRect(0, CHAO, LARGURA, 4);
  for (const b of j.blocos) c.fillRect(b.x, CHAO - b.a, b.l, b.a);
  const p = j.jogador;
  c.fillRect(p.x, p.y, p.lado, p.lado);
  if (j.fase !== 'jogando') {
    c.textAlign = 'center'; c.font = 'bold 40px ui-rounded, system-ui, sans-serif';
    c.fillText(j.fase === 'fim' ? `Bateu! ${j.pontos} ${j.pontos === 1 ? 'ponto' : 'pontos'}` : 'Toque para pular', LARGURA / 2, 130);
    c.font = '24px ui-rounded, system-ui, sans-serif';
    c.fillText(j.fase === 'fim' ? 'Toque para tentar de novo' : 'ou aperte espaço', LARGURA / 2, 170);
  }
  $('pontos').textContent = `Pontos: ${j.pontos}`;
  $('recorde').textContent = `Recorde: ${recorde}`;
}
function quadro(agora) {
  sobra = Math.min(0.1, sobra + (agora - antes) / 1000); antes = agora;
  while (sobra >= QUADRO && j.fase === 'jogando') { avancar(j); sobra -= QUADRO; }
  if (j.fase === 'fim') {
    fimEm = agora;
    if (j.pontos > recorde) guardar.gravar(recorde = j.pontos);
    $('aviso').textContent = `Fim de jogo com ${j.pontos} ${j.pontos === 1 ? 'ponto' : 'pontos'}.`;
  }
  desenhar();
  if (j.fase === 'jogando') requestAnimationFrame(quadro);
}
function acao() {
  // Meio segundo de espera, para o último toque não recomeçar sem querer.
  if (j.fase === 'fim') { if (performance.now() - fimEm < 500) return; j = novoJogo(semente()); $('aviso').textContent = ''; }
  const parado = j.fase === 'pronto';
  apertar(j);
  if (parado) { antes = performance.now(); sobra = 0; requestAnimationFrame(quadro); }
}
tela.addEventListener('pointerdown', (e) => { if (e.button === 0) acao(); });
document.addEventListener('keydown', (e) => {
  if (e.target.closest?.('a, button, input, textarea') || !['Space', 'ArrowUp', 'Enter'].includes(e.code)) return;
  e.preventDefault(); if (!e.repeat) acao();
});
desenhar();

const item = (marca, texto, endereco) => {
  const li = document.createElement('li'), b = document.createElement('b'), t = document.createElement(endereco ? 'a' : 'span');
  b.textContent = marca; t.textContent = texto; if (endereco) t.href = endereco;
  li.append(b, t); return li;
};
const aviso = (texto) => { const li = document.createElement('li'); li.textContent = texto; return li; };

buscarPedidos().then(
  (lista) => $('pedidos').replaceChildren(...(lista.length ? lista.slice(0, 5).map((p) => item(`${p.votos} ${p.votos === 1 ? 'voto' : 'votos'}`, p.titulo, `https://github.com/${REPO}/issues/${p.numero}`)) : [aviso('Ninguém pediu nada ainda. O primeiro pode ser o seu.')])),
  () => $('pedidos').replaceChildren(aviso('Não consegui buscar os pedidos agora. Tente de novo daqui a pouco.')),
);
fetch('historia.json').then((r) => { if (!r.ok) throw new Error(); return r.json(); }).then(
  (h) => $('historia').replaceChildren(...h.reverse().map((x) => item(`Rodada ${x.rodada}`, `${x.titulo}. ${x.texto}${x.autor ? ` Pedido de @${x.autor}.` : ''}`))),
  () => $('historia').replaceChildren(aviso('Não consegui abrir a história agora.')),
);
