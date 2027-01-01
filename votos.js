// O placar dos pedidos. Usado pela página e pelo comando da rodada.
export const REPO = 'renanlocatizfernandes/voce-pede-a-ia-faz';
export const ENDERECO = `https://api.github.com/repos/${REPO}/issues?labels=pedido&state=open&per_page=100&sort=reactions-%2B1&direction=desc`;

// Empate: ganha o pedido mais antigo.
export const ordenar = (issues) => issues.filter((i) => !i.pull_request)
  .map((i) => ({ numero: i.number, titulo: i.title, votos: i.reactions?.['+1'] ?? 0, autor: i.user?.login ?? '', criado: i.created_at }))
  .sort((a, b) => b.votos - a.votos || a.criado.localeCompare(b.criado));

export async function buscarPedidos(buscar = fetch) {
  const r = await buscar(ENDERECO, { headers: { Accept: 'application/vnd.github+json' } });
  if (!r.ok) throw new Error(`O GitHub respondeu ${r.status}.`);
  return ordenar(await r.json());
}
