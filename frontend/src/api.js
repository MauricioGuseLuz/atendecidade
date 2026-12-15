const BASE = 'http://localhost:3001';
export async function listar(f = {}) {
  const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v));
  const r = await fetch(`${BASE}/chamados?${q}`);
  if (!r.ok) throw new Error('Não consegui carregar os chamados');
  return r.json();
}
export async function criar(dados) {
  const r = await fetch(`${BASE}/chamados`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) });
  const j = await r.json();
  if (!r.ok) throw new Error((j.erros || ['Erro ao criar']).join('; '));
  return j;
}
export async function mudarStatus(id, status) {
  const r = await fetch(`${BASE}/chamados/${id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) });
  if (!r.ok) throw new Error('Não consegui mudar o status');
  return r.json();
}
