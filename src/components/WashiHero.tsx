"use client";

import { motion } from "motion/react";
import { KoiCanvas } from "@/components/KoiCanvas";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

export function WashiHero() {
  return (
    <div
      className="min-h-screen w-full font-[family-name:var(--font-jakarta)] antialiased selection:bg-[var(--washi-accent)] selection:text-[var(--washi-paper)]"
      style={{
        backgroundColor: "var(--washi-paper)",
        color: "var(--washi-ink)",
      }}
    >
      {/* Edge-aligned navigation */}
      <header
        className="w-full border-b"
        style={{ borderColor: "var(--washi-hairline)" }}
      >
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12"
        >
          <a
            href="#top"
            className="tactile-link flex items-center gap-3 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center text-sm font-medium"
              style={{
                backgroundColor: "var(--washi-accent)",
                color: "var(--washi-paper)",
              }}
            >
              鯉
            </span>
            <span className="text-sm font-medium tracking-tight">
              Daniel Godri Neto
            </span>
          </a>

          <div className="flex items-center gap-5 sm:gap-7">
            <a
              href="#sistemas"
              className="tactile-link whitespace-nowrap text-sm"
              style={{ color: "var(--washi-ink)" }}
            >
              Sistemas
            </a>
            <a
              href="#lab"
              className="tactile-link whitespace-nowrap text-sm"
              style={{ color: "var(--washi-ink)" }}
            >
              Lab
            </a>
            <a
              href="#contato"
              className="tactile-link whitespace-nowrap text-sm"
              style={{ color: "var(--washi-ink)" }}
            >
              Contato
            </a>
            <span
              className="hidden whitespace-nowrap font-[family-name:var(--font-mono)] text-xs sm:inline-block"
              style={{ color: "var(--washi-muted)" }}
            >
              CWB · BRT
            </span>
          </div>
        </nav>
      </header>

      {/* First fold: asymmetric 58 / 42 composition */}
      <main
        id="top"
        className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[58fr_42fr] lg:gap-12">
          {/* Left column (58%) */}
          <motion.div
            initial={{ opacity: 0, transform: "translateY(10px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.35, ease: EASE_OUT_STRONG }}
            className="flex flex-col items-start"
          >
            <h1
              className="font-[family-name:var(--font-instrument)] not-italic text-[clamp(2.75rem,5.4vw,5rem)] leading-[1.02] tracking-[-0.02em]"
              style={{ color: "var(--washi-ink)" }}
            >
              Sistemas construídos para durar no silêncio.
            </h1>

            <p
              className="mt-6 text-base leading-relaxed sm:text-[17px]"
              style={{ color: "var(--washi-muted)" }}
            >
              Ciência da Computação · PUCPR · Rust, FastAPI, GPU culling
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#sistemas"
                className="tactile-btn inline-flex items-center justify-center px-6 py-3 text-sm font-medium whitespace-nowrap"
                style={{
                  backgroundColor: "var(--washi-ink)",
                  color: "var(--washi-paper)",
                }}
              >
                Ver sistemas
              </a>

              <a
                href="https://github.com/DanielGodriNeto"
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn inline-flex items-center justify-center border px-5 py-3 text-sm font-medium whitespace-nowrap"
                style={{
                  borderColor: "var(--washi-hairline)",
                  color: "var(--washi-ink)",
                  backgroundColor: "transparent",
                }}
              >
                GitHub ↗
              </a>
            </div>
          </motion.div>

          {/* Right column (42%) */}
          <motion.div
            initial={{ opacity: 0, transform: "translateY(10px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.35, ease: EASE_OUT_STRONG }}
            className="flex flex-col"
          >
            <div
              className="relative h-[340px] w-full overflow-hidden sm:h-[400px] lg:h-[460px]"
              style={{
                border: "1px solid var(--washi-hairline)",
                backgroundColor: "var(--washi-paper)",
              }}
            >
              <KoiCanvas
                variant="washi"
                fishCount={8}
                className="h-full w-full"
              />
            </div>

            <p
              className="mt-3 font-[family-name:var(--font-mono)] text-xs tracking-tight"
              style={{ color: "var(--washi-muted)" }}
            >
              Simulação física em tempo real · clique na água
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
