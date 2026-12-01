# Realize Filmes — landing page

Landing da Realize Filmes (produtora de Belém do Pará), montada a partir da landing do STUDIO PHOTON
(`C:\TheMASTERBeck\STUDIO-PHOTON\thiago-beck`) em 01/12/2026. Mesma base: Vite 8 + React 19 + GSAP,
rotas `/pt/`, `/en/` e `/it/`.

Cânone do cliente: `..\DOCUMENTO-MESTRE.md`.

Publicação: https://thetbeck.github.io/realize-filmes/pt/
Estudo do logotipo: https://thetbeck.github.io/realize-filmes/estudo/
Repositório: https://github.com/theTBeck/realize-filmes

## Rodar

```
pnpm install
pnpm build
pnpm preview      # http://127.0.0.1:4173/pt/
```

`pnpm dev` abre o modo de desenvolvimento em http://127.0.0.1:5173/pt/.

## Onde mexer

- Marca, logo e contatos: topo de `src/content.js` (objeto `brand`).
  - Paleta e fontes: Opção A · Noir Cinema (prancha e README em `estudos\\logo-melhorado\\`).
    Preto cinema `#0A0A0A`, off-white `#FFFBF2`, vermelho Realize `#ED171B`, cinza pedra `#BDBAB3`.
    Títulos em Instrument Serif, texto em Inter Tight.
  - Logos SVG em `public/brand/`, apontados por `brand.logos`:
    - cabeçalho (fundo escuro): `monogramaClaro` → `rlz-monograma-claro.svg`
    - hero (fundo escuro): `completoClaro` → `rlz-logo-completo-claro.svg`
    - rodapé (faixa off-white): `completoEscuro` → `rlz-logo-completo-escuro.svg`
  - `brand.logo` continua no SVG (`rlz-logo-completo-escuro.svg` e as variantes em `brand.logos`).
    O `og:image` e o `twitter:image` de `index.html` apontam para `brand/og-realize-1200x630.png`
    (PNG 1200×630 entregue pela DoiDONNA em `estudos\logo-melhorado\og\` ).
  - Favicon: `public/brand/favicon.svg` (e .ico / png), o RLZ principal. A alternativa só com o R não entra.
  - Contatos: `brand.contacts` com os marcadores `[E-MAIL A PREENCHER]`, `[WHATSAPP A PREENCHER]`
    e `[INSTAGRAM A PREENCHER]`. Enquanto houver marcador, a página exibe o marcador e os botões de
    contato levam à seção `#contact`.
- Textos: `src/content.js` e `src/products.js` (PT/EN/IT).
- Ajustes visuais da marca: `src/realize.css`.
- Filmes e imagens: `public/media` (material do STUDIO PHOTON, conforme o cânone do cliente).
