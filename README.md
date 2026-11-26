# Jungle Marketplace (Kurio)

NFT marketplace em React + TypeScript, feito para o desafio Frontend da Jungle Gaming.
**Status: em desenvolvimento.** Apenas a tela Início foi entregue.

## Stack

React, TypeScript, Vite, TanStack Router, TanStack Query, Axios, Tailwind CSS e MSW (API simulada).

## Como executar

Requisitos: Node.js 20 ou superior e npm.

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

### API simulada (MSW)

Os dados vêm do MSW, que roda no navegador. Ele é ligado pela variável
`VITE_ENABLE_MOCKS=true`, já definida em `.env.development`.
Não é necessário nenhum backend.

### Outros comandos

- `npm run build`: gera a versão de produção
- `npm run lint`: confere o código

## O que está pronto

- Tela Início em desktop e mobile (banner, filtros, grade de NFTs, destaque, promoções, diário e rodapé)
- Catálogo lendo a API simulada (MSW + Axios + TanStack Query)
- Paginação pela URL (`/?page=2`), que sobrevive a refresh e ao botão voltar
- Rotas com TanStack Router

## O que ainda não foi feito

- Busca, filtros e ordenação funcionando (hoje são só visuais)
- Detalhe do NFT, carrinho, pagamento, confirmação
- Login, cadastro, perfil e carteiras
- Socket.IO (tempo real)
- Testes Playwright e auditoria Lighthouse
- Skeletons com shimmer
- Deploy

## Desvios do Figma

- Ícones da lucide-react e do Simple Icons no lugar dos ícones Iconly
- Grade de NFTs fluida (colunas flexíveis) em vez de colunas fixas de 258px
- Imagens de promoções e do diário reaproveitam NFTs do catálogo
- Não há frame de tablet: em 768px o layout se adapta
