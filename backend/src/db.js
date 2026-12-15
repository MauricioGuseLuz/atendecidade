import { DatabaseSync } from 'node:sqlite';
// SQLite nativo do Node 22+ — sem dependência externa, sem compilação.
export function openDb(path = 'chamados.db') {
  const db = new DatabaseSync(path);
  db.exec(`CREATE TABLE IF NOT EXISTS chamados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL, setor TEXT NOT NULL, prioridade TEXT NOT NULL,
    descricao TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'aberto',
    criado_em TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  return db;
}
