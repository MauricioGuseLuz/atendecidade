const SETORES = ['Saúde', 'Educação', 'Obras', 'Trânsito', 'Outros'];
const PRIORIDADES = ['baixa', 'media', 'alta'];
const STATUS = ['aberto', 'em_atendimento', 'resolvido'];
export function validateChamado(b) {
  const e = [];
  if (!b?.titulo?.trim() || b.titulo.trim().length < 5) e.push('titulo: mínimo 5 caracteres');
  if (!SETORES.includes(b?.setor)) e.push('setor: ' + SETORES.join(', '));
  if (!PRIORIDADES.includes(b?.prioridade)) e.push('prioridade: baixa, media ou alta');
  if (typeof b?.descricao !== 'string') e.push('descricao: texto obrigatório');
  return e;
}
export { SETORES, PRIORIDADES, STATUS };
