# AGENTS.md

Orientações para agentes de IA (Claude Code e outros) ao trabalhar neste repositório.

## Visão geral

`clone-tabnews-ia` é um clone do TabNews construído com Next.js.

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- **JavaScript** (sem TypeScript)
- Gerenciador de pacotes: **npm**

## Comandos

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento (http://localhost:3000)
npm run build   # build de produção
npm start       # roda o build de produção
npm run services:up    # sobe o Postgres local no Docker
npm run services:stop  # para o Postgres local
npm run services:down  # remove o container do Postgres
npm test        # build + testes (exige o Postgres rodando)
```

## Convenções

- Idioma: o conteúdo da interface, as mensagens de commit e a documentação são escritos em **português (pt-BR)**.
- Mensagens de commit: verbo no presente do indicativo, 3ª pessoa, descrevendo a mudança (ex.: "Altera texto da página inicial").
- Componentes como funções com `export default`, em arquivos `.js`.
- Mantenha as versões das dependências fixas (sem `^` ou `~`) no `package.json`.
- Branch principal: `master`.

## Testes

- **Toda rota precisa de um teste E2E** (páginas e rotas de API). O teste faz requisições HTTP ao servidor do Next.js de verdade, que acessa o banco de verdade: nada de mocks do servidor ou do banco.
- Os testes ficam em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status/get.test.js` para `GET /api/v1/status`).
- O setup em `tests/servidor.js` carrega o `.env.development`, espera o Postgres responder e sobe o `next start`; use `inject("urlBase")` para montar as URLs.
