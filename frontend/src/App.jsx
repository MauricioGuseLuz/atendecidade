import { useEffect, useState } from 'react';
import { listar, criar, mudarStatus } from './api.js';

export default function App() {
  const [lista, setLista] = useState([]);
  const [filtro, setFiltro] = useState({ status: '', setor: '', q: '' });
  const [form, setForm] = useState({ titulo: '', setor: 'Saúde', prioridade: 'media', descricao: '' });
  const [msg, setMsg] = useState('');
  const carregar = () => listar(filtro).then(setLista).catch(e => setMsg(e.message));
  useEffect(() => { carregar(); }, [filtro]);
  async function enviar(e) {
    e.preventDefault(); setMsg('');
    try { await criar(form); setForm({ titulo: '', setor: 'Saúde', prioridade: 'media', descricao: '' }); setMsg('Chamado criado!'); carregar(); }
    catch (err) { setMsg(err.message); }
  }
  return (<main style={{ fontFamily: 'sans-serif', maxWidth: 720, margin: '0 auto', padding: 16 }}>
    <h1>AtendeCidade — chamados da prefeitura</h1>
    <p>Front React + API Node.js. Filtre por status, setor ou busca.</p>
    <form onSubmit={enviar} style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
      <input placeholder="Título (mín. 5 letras)" value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} />
      <select value={form.setor} onChange={e => setForm({ ...form, setor: e.target.value })}>{['Saúde','Educação','Obras','Trânsito','Outros'].map(s => <option key={s}>{s}</option>)}</select>
      <select value={form.prioridade} onChange={e => setForm({ ...form, prioridade: e.target.value })}><option value="baixa">baixa</option><option value="media">média</option><option value="alta">alta</option></select>
      <textarea placeholder="Descrição" value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} />
      <button>Criar chamado</button>
    </form>
    {msg && <p>{msg}</p>}
    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <select value={filtro.status} onChange={e => setFiltro({ ...filtro, status: e.target.value })}><option value="">todos os status</option><option value="aberto">aberto</option><option value="em_atendimento">em atendimento</option><option value="resolvido">resolvido</option></select>
      <input placeholder="Buscar..." value={filtro.q} onChange={e => setFiltro({ ...filtro, q: e.target.value })} />
    </div>
    <ul>{lista.map(c => (<li key={c.id}><b>{c.titulo}</b> — {c.setor} · {c.prioridade} · {c.status}{' '}
      <button onClick={() => mudarStatus(c.id, 'em_atendimento').then(carregar)}>atender</button>{' '}
      <button onClick={() => mudarStatus(c.id, 'resolvido').then(carregar)}>resolver</button></li>))}</ul>
  </main>);
}
