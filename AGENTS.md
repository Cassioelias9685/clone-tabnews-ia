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
```

## Convenções

- Idioma: o conteúdo da interface, as mensagens de commit e a documentação são escritos em **português (pt-BR)**.
- Mensagens de commit: verbo no presente do indicativo, 3ª pessoa, descrevendo a mudança (ex.: "Altera texto da página inicial").
- Componentes como funções com `export default`, em arquivos `.js`.
- Mantenha as versões das dependências fixas (sem `^` ou `~`) no `package.json`.
- Branch principal: `master`.
