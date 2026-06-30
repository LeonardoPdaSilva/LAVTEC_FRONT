# Assistência Técnica — Frontend (React + Vite)

SPA para cadastro, login e solicitação de atendimento técnico, consumindo a API em `http://localhost:3000`.

## Como rodar

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

> Certifique-se de que a API backend esteja rodando em `http://localhost:3000` antes de testar login/cadastro/solicitações.

## Rotas

| Rota             | Página                      | Protegida |
|-------------------|------------------------------|-----------|
| `/`               | Login                        | Não       |
| `/cadastro`        | Cadastro de usuário          | Não       |
| `/especificacoes`  | Nova solicitação de atendimento | Sim    |
| `/confirmacao`     | Confirmação da solicitação   | Sim       |

## Estrutura

```
src/
├── components/   # Header, Button, Input, Card, Alert (reutilizáveis)
├── pages/        # Login, Cadastro, EspecificacoesMaquina, ConfirmacaoAtendimento
├── services/      # api.js (instância axios)
├── routes/        # AppRoutes.jsx, PrivateRoute.jsx
├── styles/        # global.css, Auth.css
├── App.jsx
└── main.jsx
```

## Fluxo de autenticação

1. Usuário faz login (`POST /login`) com telefone e senha.
2. Como a API não retorna o `id` do usuário no login, o frontend busca `GET /usuarios`, encontra o usuário pelo telefone e salva `id_usuario`, `nome` e `telefone` no `localStorage`.
3. As rotas `/especificacoes` e `/confirmacao` são protegidas por `PrivateRoute` e exigem `id_usuario` salvo.
4. Ao enviar uma solicitação (`POST /solicitacoes`), o `id_usuario` do `localStorage` é incluído automaticamente no payload.
