import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/server.js';
import fs from 'node:fs';

test('rejeita chamado sem título e aceita um válido, depois muda o status', async () => {
  const app = createApp(':memory:');
  const server = app.listen(0);
  const base = `http://localhost:${server.address().port}`;
  try {
    let r = await fetch(base + '/chamados', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titulo: 'oi', setor: 'Saúde', prioridade: 'alta', descricao: '' }) });
    assert.equal(r.status, 400);
    r = await fetch(base + '/chamados', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titulo: 'Buraco na rua', setor: 'Obras', prioridade: 'alta', descricao: 'Na rua principal' }) });
    assert.equal(r.status, 201);
    const criado = await r.json();
    assert.equal(criado.status, 'aberto');
    r = await fetch(`${base}/chamados/${criado.id}/status`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'resolvido' }) });
    assert.equal((await r.json()).status, 'resolvido');
  } finally { server.close(); }
});
