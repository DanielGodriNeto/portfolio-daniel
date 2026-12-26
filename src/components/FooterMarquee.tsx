"use client";

import { useState } from "react";

export function FooterMarquee({ isDark }: { isDark: boolean }) {
  const [copied, setCopied] = useState(false);
  const borderCol = isDark ? "rgba(234,230,223,0.12)" : "rgba(20,19,17,0.12)";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("godrineto@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <footer
      className="w-full overflow-hidden border-t pt-12 pb-10"
      style={{ borderColor: borderCol }}
    >
      {/* Marquee lento e contido */}
      <div className="mb-10 flex overflow-hidden whitespace-nowrap select-none">
        <div className="flex animate-[marquee_28s_linear_infinite] gap-8 font-[family-name:var(--font-instrument)] text-4xl tracking-tight opacity-85 sm:text-6xl">
          <span>Daniel Godri Neto · Engenharia de Sistemas ·</span>
          <span>Daniel Godri Neto · Engenharia de Sistemas ·</span>
          <span>Daniel Godri Neto · Engenharia de Sistemas ·</span>
          <span>Daniel Godri Neto · Engenharia de Sistemas ·</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 font-[family-name:var(--font-mono)] text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="tactile-btn border px-3.5 py-2"
            style={{ borderColor: borderCol }}
          >
            {copied ? "Copiado ✓" : "godrineto@gmail.com"}
          </button>
          <a
            href="https://github.com/DanielGodriNeto"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-link opacity-75"
          >
            GitHub ↗
          </a>
          <a
            href="https://www.linkedin.com/in/danielgodrineto"
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-link opacity-75"
          >
            LinkedIn ↗
          </a>
        </div>

        <span className="opacity-55">PUCPR · Curitiba, BR · CWB</span>
      </div>
    </footer>
  );
}
