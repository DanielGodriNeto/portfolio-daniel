"use client";

import { useCallback, useState } from "react";
import { motion } from "motion/react";
import { IntroFlipbook } from "@/components/IntroFlipbook";
import { FloatingDock } from "@/components/FloatingDock";
import { ProjectTrack } from "@/components/ProjectTrack";
import { BadgesStrip } from "@/components/BadgesStrip";
import { FooterMarquee } from "@/components/FooterMarquee";

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-clip transition-colors duration-300"
      style={{
        backgroundColor: isDark ? "var(--sumi-paper)" : "var(--washi-paper)",
        color: isDark ? "var(--sumi-ink)" : "var(--washi-ink)",
      }}
    >
      <IntroFlipbook onComplete={handleIntroComplete} />
      <FloatingDock isDark={isDark} onToggleTheme={() => setIsDark((v) => !v)} />

      {/* 1ª Dobra editorial assimétrica (grid 12 colunas) + Faixa horizontal */}
      <main className="relative z-10 flex flex-col pt-24 sm:pt-32">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 pb-10 sm:px-6 sm:pb-14 lg:grid-cols-12 lg:items-end">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(9px)", transform: "translateY(12px)" }}
            animate={
              introDone
                ? { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" }
                : { opacity: 0, filter: "blur(9px)", transform: "translateY(12px)" }
            }
            transition={{ duration: 0.92, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-[family-name:var(--font-instrument)] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.035em] lg:col-span-9"
          >
            Sistemas em Rust, simulações físicas e interfaces construídas no detalhe.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, transform: "translateY(8px)" }}
            animate={
              introDone
                ? { opacity: 1, transform: "translateY(0px)" }
                : { opacity: 0, transform: "translateY(8px)" }
            }
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] lg:col-span-3 lg:items-end lg:text-right"
          >
            <span className="font-medium">Daniel Godri Neto</span>
            <span className="opacity-75">Engenheiro de Sistemas · CWB</span>
          </motion.div>
        </div>

        <ProjectTrack isDark={isDark} ready={introDone} />
        <BadgesStrip isDark={isDark} />
        <FooterMarquee isDark={isDark} />
      </main>
    </div>
  );
}
