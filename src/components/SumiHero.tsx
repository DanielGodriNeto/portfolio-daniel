"use client";

import { motion } from "motion/react";
import { KoiCanvas } from "./KoiCanvas";

const NAV_ITEMS = [
  { num: "01", label: "Sistemas", href: "#sistemas" },
  { num: "02", label: "Lab", href: "#lab" },
  { num: "03", label: "Sobre", href: "#sobre" },
] as const;

const METRICS = [
  { label: "Godri", value: "1.600+ testes" },
  { label: "PulseHook", value: "113.4×" },
  { label: "Diamond Agent", value: "71/100" },
] as const;

const ENTER_TRANSITION = {
  duration: 0.35,
  ease: [0.23, 1, 0.32, 1] as const,
};

export default function SumiHero() {
  return (
    <section
      aria-label="Apresentação Sumi & Lacquer"
      className="relative min-h-dvh w-full overflow-hidden bg-[var(--sumi-paper)] text-[var(--sumi-ink)] font-[family-name:var(--font-geist)] flex flex-col justify-between"
    >
      {/* Palco Koi full-bleed contido com respiro Ma */}
      <div
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 z-0"
      >
        <div className="absolute inset-y-0 right-0 w-full md:w-[78%] lg:w-[74%]">
          <KoiCanvas variant="sumi" fishCount={10} className="h-full w-full" />
        </div>

        {/* Gradiente sutil de proteção à esquerda e base para legibilidade */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--sumi-paper) 0%, rgba(11, 12, 14, 0.88) 32%, rgba(11, 12, 14, 0.32) 64%, rgba(11, 12, 14, 0) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(0deg, var(--sumi-paper) 0%, rgba(11, 12, 14, 0.72) 48%, rgba(11, 12, 14, 0) 100%)",
          }}
        />
      </div>

      {/* Nav minimalista nas bordas */}
      <header className="pointer-events-none relative z-10 w-full px-6 pt-6 sm:px-10 sm:pt-8">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 border-b border-[var(--sumi-hairline)] pb-4"
        >
          <a
            href="#"
            className="pointer-events-auto tactile-link inline-flex items-center gap-3 whitespace-nowrap text-[var(--sumi-ink)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center border border-[var(--sumi-hairline)] bg-[var(--sumi-surface)] text-sm font-medium text-[var(--sumi-accent)]"
            >
              鯉
            </span>
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-[0.18em] uppercase">
              D. GODRI
            </span>
          </a>

          <ul className="pointer-events-auto flex items-center gap-5 sm:gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.num}>
                <a
                  href={item.href}
                  className="tactile-link inline-flex items-baseline gap-1.5 whitespace-nowrap text-xs sm:text-sm text-[var(--sumi-ink)]"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--sumi-accent)]">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Assimetria inferior-esquerda */}
      <div className="pointer-events-none relative z-10 w-full px-6 pb-8 pt-24 sm:px-10 sm:pb-12">
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, transform: "translateY(10px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={ENTER_TRANSITION}
            className="pointer-events-auto max-w-2xl"
          >
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--sumi-muted)]">
              Sumi &amp; Lacquer · 01
            </p>

            <h1 className="font-[family-name:var(--font-space)] not-italic text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--sumi-ink)]">
              Engenharia de sistemas de baixa latência, motores e automação.
            </h1>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#sistemas"
                className="tactile-btn inline-flex items-center justify-center border border-[var(--sumi-accent)] bg-[var(--sumi-accent)] px-5 py-2.5 text-sm font-medium text-[var(--sumi-ink)] whitespace-nowrap hover:brightness-110"
              >
                Explorar sistemas
              </a>

              <a
                href="https://github.com/DanielGodriNeto"
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center justify-center border border-[var(--sumi-hairline)] bg-[var(--sumi-surface)] px-5 py-2.5 text-sm font-medium text-[var(--sumi-ink)] whitespace-nowrap hover:border-[var(--sumi-muted)]"
              >
                GitHub ↗
              </a>
            </div>

            <div
              aria-label="Métricas selecionadas"
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--sumi-hairline)] pt-4 font-[family-name:var(--font-mono)] text-xs text-[var(--sumi-muted)]"
            >
              {METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span className="text-[var(--sumi-ink)]">{metric.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{metric.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
