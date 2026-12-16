# Bruno Xavier — BX Performance

Landing page premium para personal trainer, construída com Next.js, TypeScript, GSAP/ScrollTrigger e Lenis.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Configuração

Edite [`src/config/site-config.ts`](./src/config/site-config.ts) para preencher WhatsApp, Instagram, e-mail, CREF, biografia, serviços, planos, FAQ e imagens oficiais. O número do WhatsApp deve ser informado com DDI e apenas números, por exemplo `5511999999999`.

A foto oficial atual está em `public/images/bruno-xavier.png` e é usada no hero e na seção Sobre. A seção de resultados permanece em estado vazio até que imagens/depoimentos reais e autorizados sejam cadastrados.

## Scripts

- `npm run dev` — desenvolvimento
- `npm run build` — build de produção
- `npm run start` — servidor de produção
- `npm run typecheck` — validação TypeScript

O projeto está pronto para deploy na Vercel. Não há backend pago: o formulário monta uma mensagem e abre o WhatsApp configurado.
