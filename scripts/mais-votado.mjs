#!/usr/bin/env node
import { buscarPedidos, REPO } from '../votos.js';
try {
  const lista = await buscarPedidos();
  if (!lista.length) console.log('Nenhum pedido aberto.');
  for (const p of lista.slice(0, 5)) console.log(`${p.votos} voto(s)  #${p.numero}  ${p.titulo.replace(/[\x00-\x1f\x7f-\x9f]/g, ' ')}  https://github.com/${REPO}/issues/${p.numero}`);
} catch (erro) { console.error(`Não deu para buscar os pedidos: ${erro.message}`); process.exit(1); }
