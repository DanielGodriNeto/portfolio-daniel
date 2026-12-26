"use client";

import Link from "next/link";

interface FloatingDockProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function FloatingDock({ isDark, onToggleTheme }: FloatingDockProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3.5 sm:px-6">
      {/* Marca à esquerda */}
      <Link
        href="/"
        className="tactile-link flex items-center gap-2.5 text-sm font-medium tracking-tight whitespace-nowrap"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center bg-[#C83E2B] text-xs font-medium text-[#F6F3EC]">
          鯉
        </span>
        <span className="hidden sm:inline">Daniel Godri</span>
      </Link>

      {/* Dock central liquid-glass */}
      <nav
        aria-label="Navegação principal"
        className="flex items-center gap-1 rounded-full border border-white/20 bg-black/45 px-2 py-1.5 text-xs font-medium text-[#F6F3EC] shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
      >
        <Link
          href="/#work"
          className="tactile-btn rounded-full px-3.5 py-1.5 whitespace-nowrap hover:bg-white/10"
        >
          Work
        </Link>
        <Link
          href="/work/godri-browser"
          className="tactile-btn rounded-full px-3.5 py-1.5 whitespace-nowrap hover:bg-white/10"
        >
          Playtests
        </Link>
        <a
          href="https://github.com/DanielGodriNeto"
          target="_blank"
          rel="noopener noreferrer"
          className="tactile-btn rounded-full px-3.5 py-1.5 whitespace-nowrap hover:bg-white/10"
        >
          GitHub ↗
        </a>
      </nav>

      {/* Controles à direita */}
      <div className="flex items-center gap-2.5">
        <a
          href="https://www.linkedin.com/in/danielgodrineto"
          target="_blank"
          rel="noopener noreferrer"
          className="tactile-link hidden font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider opacity-75 sm:inline whitespace-nowrap"
        >
          LinkedIn ↗
        </a>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "Mudar para tema claro Washi" : "Mudar para tema escuro Sumi"}
          className="tactile-btn flex h-8 w-8 items-center justify-center rounded-full border border-current/20"
          title={isDark ? "Tema Washi (Claro)" : "Tema Sumi (Escuro)"}
        >
          <span
            className="h-3.5 w-3.5 rounded-full border border-current"
            style={{
              background: isDark
                ? "linear-gradient(90deg, #EAE6DF 50%, transparent 50%)"
                : "linear-gradient(90deg, #141311 50%, transparent 50%)",
            }}
          />
        </button>
      </div>
    </header>
  );
}
