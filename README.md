# Vini & Mavi — Nossa história

Landing page romântica feita com Vite, React, TypeScript, Tailwind CSS e Framer Motion.

## Requisitos

- Node.js 20.19+ ou 22.12+
- npm

## Instalar e rodar

```bash
npm install
npm run dev
```

O Vite informa no terminal o endereço local da aplicação.

## Build de produção

```bash
npm run build
npm run preview
```

## Como trocar fotos e textos

Edite [`src/data/content.ts`](./src/data/content.ts). Nesse arquivo ficam os nomes, a data de início do relacionamento, a imagem do Hero, os eventos da linha do tempo e todas as páginas do livro. Troque as URLs de exemplo pelas URLs das suas imagens e ajuste os textos diretamente nos objetos e arrays.

Para mudar a ordem, adicionar ou remover páginas, edite o array `bookPages`. Cada página usa um tipo discriminado (`cover`, `photos`, `text`, `song`, `list` ou `back`). A música aceita uma URL opcional em `embedUrl`. O contador usa `relationshipStartDate`, no formato ISO.

Para montar a playlist da seção de trilha sonora, adicione objetos ao array `soundtrackTracks` em `src/data/content.ts`, com `id`, `title`, `audioUrl` e, opcionalmente, `artist` e `duration` (em segundos, para exibir o tempo total enquanto o áudio carrega). Use uma URL direta para um arquivo de áudio compatível com o navegador (como MP3, OGG ou WAV). O player mostra apenas a faixa atual; o botão de pular avança para a próxima. As duas faixas de exemplo são de Kevin MacLeod, disponibilizadas pelo [Incompetech](https://incompetech.com/music/royalty-free/licenses/) sob a licença [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/); mantenha os créditos ao reutilizá-las.

As imagens de exemplo usam URLs do Unsplash e são carregadas sob demanda nas seções de conteúdo.
