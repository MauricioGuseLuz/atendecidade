# AtendeCidade — Painel de chamados para prefeituras

Projeto full stack pequeno de painel de chamados de atendimento municipal, com **React + Node.js, SQL e Git**.

## O que faz

- Cadastrar chamado (título, setor, prioridade, descrição)
- Listar, filtrar por status/setor e buscar por texto
- Mudar status: aberto → em atendimento → resolvido
- API REST em Node.js + Express, com dados em SQLite nativo do Node 22+
- Front em React + Vite, com feedback de erro e de carregamento
- Validação dos dados no back-end

## Como rodar

Use dois terminais:

```bash
# 1) back-end
cd backend
npm install
npm run dev        # http://localhost:3001 — teste: GET /health

# 2) front-end
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Testes

```bash
cd backend
npm install
npm test           # node:test — validação, criação e troca de status
```

## Estrutura

```text
backend/src/server.js    # Express, rotas REST
backend/src/db.js        # SQLite nativo do Node
backend/src/validate.js  # regras de validação
backend/test/api.test.js # teste automatizado da API
frontend/src/App.jsx     # lista, filtros, formulário
frontend/src/api.js      # chamadas à API
```

## Sobre o projeto

Construí este projeto com apoio de IA para acelerar o esqueleto inicial, revisando e testando cada parte: rodei a API, testei as rotas e corrigi os erros que apareceram no terminal.
