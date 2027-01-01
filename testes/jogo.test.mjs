import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CHAO, apertar, avancar, novoJogo } from '../motor.js';
import { buscarPedidos, ordenar } from '../votos.js';

const partida = (semente, segundos, robo) => {
  const j = novoJogo(semente); apertar(j);
  for (let i = 0; i < segundos * 60 && j.fase === 'jogando'; i++) { if (robo) robo(j); avancar(j); }
  return j;
};
const esperto = (j) => { const b = j.blocos.find((b) => b.x + b.l > j.jogador.x); if (b && b.x - 160 < j.velocidade * 0.13) apertar(j); };

test('dá para jogar: um robô passa 2 minutos em 50 partidas', () => {
  for (let s = 1; s <= 50; s++) { const j = partida(s, 120, esperto); assert.equal(j.fase, 'jogando', `partida ${s} parou com ${j.pontos}`); assert.ok(j.pontos > 50); }
});
test('quem não faz nada perde', () => { for (let s = 1; s <= 20; s++) assert.equal(partida(s, 15).fase, 'fim'); });
test('a mesma semente dá a mesma partida', () => assert.deepEqual(partida(7, 30, esperto), partida(7, 30, esperto)));
test('não há pulo no ar', () => {
  const j = novoJogo(); apertar(j); avancar(j); const v = j.jogador.vy; apertar(j);
  assert.equal(j.jogador.vy, v); assert.ok(j.jogador.y < CHAO - 40);
});
test('mais votos primeiro, empate para o mais antigo, PR não conta', () => {
  const i = (number, v, d, extra) => ({ number, title: `t${number}`, created_at: d, reactions: { '+1': v }, user: { login: 'x' }, ...extra });
  assert.deepEqual(ordenar([i(1, 2, '2027-01-03'), i(2, 5, '2027-01-02'), i(3, 2, '2027-01-01'), i(4, 9, '2027-01-01', { pull_request: {} })]).map((p) => p.numero), [2, 3, 1]);
});
test('erro do GitHub não vira lista vazia', () => assert.rejects(buscarPedidos(async () => ({ ok: false, status: 403 })), /403/));
test('a história está em ordem', () => JSON.parse(readFileSync(new URL('../historia.json', import.meta.url))).forEach((x, n) => { assert.equal(x.rodada, n); assert.ok(x.titulo && x.texto); }));
