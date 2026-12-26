"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { IntroFlipbook } from "@/components/IntroFlipbook";
import { FloatingDock } from "@/components/FloatingDock";
import { ProjectTrack } from "@/components/ProjectTrack";
import { BadgesStrip } from "@/components/BadgesStrip";
import { FooterMarquee } from "@/components/FooterMarquee";

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-300"
      style={{
        backgroundColor: isDark ? "var(--sumi-paper)" : "var(--washi-paper)",
        color: isDark ? "var(--sumi-ink)" : "var(--washi-ink)",
      }}
    >
      <IntroFlipbook />
      <FloatingDock isDark={isDark} onToggleTheme={() => setIsDark((v) => !v)} />

      {/* Halos ambientais sutis */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-[35%] left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full opacity-60"
          style={{
            background: isDark
              ? "radial-gradient(closest-side, rgba(217,69,52,0.08), transparent 70%)"
              : "radial-gradient(closest-side, rgba(255,255,255,0.75), transparent 70%)",
          }}
        />
      </div>

      {/* 1ª Dobra espaçosa + Faixa horizontal com wheel */}
      <main className="relative z-10 flex flex-col pt-28 sm:pt-36">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-6 pb-16 text-center sm:pb-24">
          <motion.p
            initial={{ opacity: 0, filter: "blur(9px)", transform: "translateY(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" }}
            transition={{ duration: 0.92, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-instrument)] text-3xl leading-[1.12] tracking-tight sm:text-5xl"
          >
            Sistemas em Rust, simulações físicas e interfaces construídas no detalhe.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, transform: "translateY(6px)" }}
            animate={{ opacity: 0.65, transform: "translateY(0px)" }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em]"
          >
            Daniel Godri Neto · Curitiba · Role sobre os cards ou clique para testar
          </motion.p>
        </div>

        <ProjectTrack isDark={isDark} />
        <BadgesStrip isDark={isDark} />
        <FooterMarquee isDark={isDark} />
      </main>
    </div>
  );
}
