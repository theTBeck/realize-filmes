# Realize Filmes — estudo melhorado do logo RLZ

STUDIO PHOTON · Direção de Arte (DoiDONNA) · pedido da Francesca/Mestre em 01/12/2026, para a landing do PADRE.

> **Propostas; cor, fonte e layout não aprovados pelo Mestre.** Só o desenho do monograma RLZ está aprovado.
> Nada foi publicado nem commitado.

## O que foi feito
O RLZ aprovado ("Logo minimalista Realize Filmes com monograma RLZ.png", 1672×941, fundo preto) foi refeito em SVG **mantendo o desenho**: mesmas formas, proporções e espaçamento.
O contorno foi medido a 50% no PNG (marching squares, precisão de subpixel). Retas e arcos foram reconstruídos sobre essa medida e as bordas quase retas foram alinhadas a vertical/horizontal.
O nome "REALIZE FILMES" também foi vetorizado do PNG, letra por letra. Não usa fonte, são só paths.
Desvio em relação ao original: média 0,10 px, p95 0,29 px, máximo 1,4 px (px do PNG 1672). Os cantos que o original tem levemente arredondados por antisserrilhado ficaram vivos. Cores do original: branco e vermelho #ED171B.

## Arquivos
- `rlz-monograma-escuro.svg` / `rlz-monograma-claro.svg`: só o monograma, fundo transparente. Escuro = traço #0A0A0A, para fundo claro. Claro = traço #FFFFFF, para fundo escuro.
- `rlz-logo-completo-escuro.svg` / `rlz-logo-completo-claro.svg`: monograma + REALIZE FILMES, fundo transparente.
- `favicon/favicon.svg`, `favicon/favicon.ico` (16/32/48), `favicon/favicon-16.png`, `favicon-32.png`, `apple-touch-icon-180.png`, `favicon-512.png`: monograma completo sobre quadrado #0A0A0A.
- `favicon/alt-R/`: alternativa só com o R, para 16 px (recorte do mesmo desenho; precisa de aprovação).
- `opcoes/opcao-{A,B,C}-*-logo-{claro,escuro}.svg`: logo completo nas cores de cada opção.
- `prancha/prancha-comparativa.html` (usa o PNG original por caminho relativo `../../`) e `prancha/prancha-comparativa.png` (original mostrado reconstruído do contorno medido).
- `og/og-realize-1200x630.png`: imagem de compartilhamento (og:image) 1200×630, logo completo claro da Opção A (Noir Cinema: #FFFBF2 e #ED171B) sobre #0A0A0A.

## Referência: jasonbergh.com
Tirei de lá o contraste preto/creme quente (#000/#1E1E1C com #FFFBF2 e #FFEEC8), a serifa editorial com tracking apertado (−0,025em) acompanhada de grotesco e mono para metadados, e a sobriedade cinematográfica. A referência usa Editorial New e Monument Grotesk, que são pagas. As opções abaixo usam equivalentes do Google Fonts.

## Opções (propostas)
**A · Noir Cinema.** Mais fiel ao aprovado.
- Cores: preto #0A0A0A, off-white #FFFBF2, vermelho Realize #ED171B, cinza pedra #BDBAB3.
- Fontes: Instrument Serif (títulos) + Inter Tight (texto).
  - https://fonts.google.com/specimen/Instrument+Serif
  - https://fonts.google.com/specimen/Inter+Tight
- Por quê: serifa editorial sóbria sobre o RLZ geométrico, com o vermelho aprovado intacto.

**B · Creme Papel.** Landing com fundo claro.
- Cores: creme #FFEEC8, papel #FFFBF2, grafite #1E1E1C, vermelho tinta #D4151A (sobre claro; sobre escuro continua #ED171B), cinza #6F6B63.
- Fontes: Newsreader itálico (títulos e texto) + DM Mono (rótulos).
  - https://fonts.google.com/specimen/Newsreader
  - https://fonts.google.com/specimen/DM+Mono
- Por quê: lembra o índice numerado da referência, e o vermelho mais fechado mantém o contraste sobre o creme.

**C · Rio Pará.** Cara de Belém, ainda sóbria.
- Cores: verde-rio #0E1713, areia #F1E8D3, urucum #E2401F (sobre escuro; sobre claro #C8321A), musgo #8E9A8F.
- Fontes: Archivo largura expandida, caixa-alta (títulos e texto) + JetBrains Mono (rótulos).
  - https://fonts.google.com/specimen/Archivo
  - https://fonts.google.com/specimen/JetBrains+Mono
- Por quê: grotesco largo, na proporção do nome do logo, e um vermelho quente de urucum.

Contraste WCAG (logo sobre o fundo): 14,6:1 a 19,2:1 nas três. O vermelho serve como acento gráfico (3,8:1 a 4,7:1), não para texto corrido. A prancha tem os valores de cada opção.

## Em aberto
- Aprovação do Mestre para cor, fonte e layout (opções A, B ou C, ou mistura).
- O favicon com RLZ completo fica pouco legível em 16 px: decidir se usa a alternativa só com o R.
- Fontes pagas da referência (Editorial New, Monument Grotesk): só entram se o Mestre quiser licenciar.
- Se o PADRE quiser a landing com Google Fonts, usar os links acima.
