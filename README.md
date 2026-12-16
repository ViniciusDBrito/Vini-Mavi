# Vini & Mavi — Nossa história

Uma experiência digital criada para celebrar uma história a dois. O projeto reúne lembranças, músicas e mensagens em uma página interativa, com uma identidade visual romântica e adaptável a diferentes tamanhos de tela.

## Sobre o projeto

O site foi desenvolvido como um presente e um arquivo afetivo. A experiência apresenta:

- Uma abertura com a mensagem do casal;
- Uma linha do tempo com momentos especiais;
- Uma trilha sonora com controles de reprodução e volume;
- Uma retrospectiva de fotos e vídeos;
- Uma seção interativa com motivos para celebrar a relação;
- Uma mensagem final e um contador de tempo juntos.

## Tecnologias

- React
- TypeScript
- Vite
- Framer Motion
- CSS

## Executar localmente

**Requisitos:** Node.js 20.19+ ou 22.12+ e npm.

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local para abrir no navegador.

## Build de produção

Para gerar a versão otimizada:

```bash
npm run build
```

Os arquivos prontos para publicação são gerados em `dist/`. Para testar a versão de produção localmente:

```bash
npm run preview
```

## Personalização

Os textos, datas, eventos, imagens e faixas da trilha sonora são configurados em [`src/data/content.ts`](./src/data/content.ts). As imagens, vídeos e músicas locais ficam em `public/`; suas subpastas e caminhos devem corresponder às referências desse arquivo.

## Publicação e privacidade

O projeto é uma aplicação estática: não possui servidor, login ou área privada. Todo arquivo incluído em `public/` pode ser acessado publicamente após a publicação. Antes de disponibilizar o site, confirme a autorização das pessoas retratadas e os direitos de uso das imagens, vídeos e músicas.

---

Feito com carinho para guardar e compartilhar boas lembranças.
