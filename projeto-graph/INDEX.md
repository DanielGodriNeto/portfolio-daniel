# Projeto: portfolio-daniel

- **Repositório público:** `https://github.com/DanielGodriNeto/portfolio-daniel`

## Arquitetura & Módulos
- `src/app/layout.tsx` — Fontes (`Instrument Serif`, `Plus Jakarta Sans`, `Space Grotesk`, `Geist`, `JetBrains Mono`) e `SmoothScroll` (Lenis).
- `src/app/globals.css` — Tokens Washi/Sumi, `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`), `.liquid-glass` com rim duplo e `prefers-reduced-motion`.
- `src/data/projects.ts` & `src/data/badges.ts` — 6 projetos reais com temas próprios, metadados técnicos e 8 badges públicos verificáveis (`public/badges/`).
- `src/components/IntroFlipbook.tsx` — Abertura flipbook (`~1.1s`, pulável com clique/Esc).
- `src/components/FloatingDock.tsx` — Dock central liquid-glass + toggle Washi/Sumi.
- `src/components/ProjectTrack.tsx` — Faixa horizontal com `wheel`-to-horizontal, inércia física, *skewX* por velocidade (via refs sem `setState` em 60fps) e `KoiCanvas` ao vivo.
- `src/components/playtests/*` & `src/app/work/[slug]/page.tsx` — Playtests interativos rápidos e páginas temáticas por projeto.
- `src/components/BadgesStrip.tsx` & `src/components/FooterMarquee.tsx` — Credenciais verificáveis e rodapé com marquee contínuo.

## Estado Atual
- **Concluído:** Showcase completo, avaliado em 2 rodadas de juízes cegos (9.2/10 em UX e Motion), publicado no GitHub e validado com `eslint` e `next build`.
