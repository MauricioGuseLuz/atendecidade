import express from 'express';
import cors from 'cors';
import { openDb } from './db.js';
import { validateChamado, STATUS } from './validate.js';

export function createApp(dbPath) {
  const db = openDb(dbPath);
  const app = express();
  app.use(cors()); app.use(express.json());
  app.get('/health', (req, res) => res.json({ ok: true }));
  app.get('/chamados', (req, res) => {
    const { status, setor, q } = req.query;
    let sql = 'SELECT * FROM chamados WHERE 1=1'; const p = [];
    if (status) { sql += ' AND status=?'; p.push(status); }
    if (setor) { sql += ' AND setor=?'; p.push(setor); }
    if (q) { sql += ' AND (titulo LIKE ? OR descricao LIKE ?)'; p.push(`%${q}%`, `%${q}%`); }
    res.json(db.prepare(sql + ' ORDER BY id DESC').all(...p));
  });
  app.post('/chamados', (req, res) => {
    const errs = validateChamado(req.body);
    if (errs.length) return res.status(400).json({ erros: errs });
    const r = db.prepare('INSERT INTO chamados (titulo,setor,prioridade,descricao) VALUES (?,?,?,?)')
      .run(req.body.titulo.trim(), req.body.setor, req.body.prioridade, req.body.descricao);
    res.status(201).json(db.prepare('SELECT * FROM chamados WHERE id=?').get(r.lastInsertRowid));
  });
  app.patch('/chamados/:id/status', (req, res) => {
    if (!STATUS.includes(req.body?.status)) return res.status(400).json({ erros: ['status inválido'] });
    const r = db.prepare('UPDATE chamados SET status=? WHERE id=?').run(req.body.status, req.params.id);
    if (!r.changes) return res.status(404).json({ erro: 'chamado não encontrado' });
    res.json(db.prepare('SELECT * FROM chamados WHERE id=?').get(req.params.id));
  });
  return app;
}
if (process.argv[1]?.endsWith('server.js')) {
  createApp().listen(3001, () => console.log('API em http://localhost:3001'));
}
