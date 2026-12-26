"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PROJECTS } from "@/data/projects";

export function IntroFlipbook({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onComplete?.();
      return;
    }
    try {
      if (sessionStorage.getItem("portfolio-intro-seen") === "1") {
        onComplete?.();
        return;
      }
    } catch {
      onComplete?.();
      return;
    }

    let current = 0;
    const startTimer = window.setTimeout(() => setVisible(true), 0);
    const interval = window.setInterval(() => {
      current += 1;
      if (current < PROJECTS.length) {
        setStep(current);
      } else {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
          try {
            sessionStorage.setItem("portfolio-intro-seen", "1");
          } catch {
            // ignore
          }
        }, 180);
      }
    }, 150);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        window.clearInterval(interval);
        setVisible(false);
        onComplete?.();
        try {
          sessionStorage.setItem("portfolio-intro-seen", "1");
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
      window.removeEventListener("keydown", onKey);
    };
  }, [onComplete]);

  const dismiss = () => {
    setVisible(false);
    onComplete?.();
    try {
      sessionStorage.setItem("portfolio-intro-seen", "1");
    } catch {
      // ignore
    }
  };

  const item = PROJECTS[step] ?? PROJECTS[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          onClick={dismiss}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-[#141414] text-[#F6F3EC] select-none"
          aria-label="Abertura do portfólio (clique ou pressione Esc para pular)"
        >
          <div className="flex items-center gap-4">
            <span className="inline-flex h-8 w-8 items-center justify-center bg-[#C83E2B] text-sm font-medium text-[#F6F3EC]">
              鯉
            </span>
            <span className="font-[family-name:var(--font-mono)] text-xs tracking-widest text-[#8B867E]">
              {item.index} / 06
            </span>
            <span className="font-[family-name:var(--font-space)] text-lg font-medium tracking-tight">
              {item.shortTitle}
            </span>
          </div>
          <span className="mt-8 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[#8B867E]">
            clique ou esc para pular
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
