# Projeto: portfolio-daniel

## Arquitetura & Módulos
- `src/app/layout.tsx` — Fontes (`Instrument Serif`, `Plus Jakarta Sans`, `Space Grotesk`, `Geist`, `JetBrains Mono`) e `SmoothScroll` (Lenis).
- `src/app/globals.css` — Tokens de design para Washi e Sumi + regras de movimento (`prefers-reduced-motion`).
- `src/components/KoiCanvas.tsx` — Port fiel do simulador físico/ASCII `koi-ascii` com variantes `washi` e `sumi`.
- `src/components/WashiHero.tsx` + `src/app/washi/page.tsx` — Direção A (Washi & Hanko).
- `src/components/SumiHero.tsx` + `src/app/sumi/page.tsx` — Direção B (Sumi & Lacquer).
- `src/app/page.tsx` — Comparador lado a lado das duas direções.

## Regras Fixas
- Zero `TorusKnotGeometry`, zero ASCII digitado na mão, zero demo falsa, zero `Inter`/gradiente roxo-azul, zero itálico em títulos.
- Commits atômicos em Conventional Commits, sem atribuição de IA e sem segredos.

## Estado Atual & Próximo Passo
- **Atual:** Scaffold inicial criado.
- **Próximo:** Portar `koi-ascii`, implementar `/washi`, `/sumi` e `/`, validar build/lint/browser.
