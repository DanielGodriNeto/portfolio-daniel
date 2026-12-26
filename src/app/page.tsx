"use client";

import { useState } from "react";
import Link from "next/link";

export default function ComparePage() {
  const [mobileTab, setMobileTab] = useState<"washi" | "sumi">("washi");

  return (
    <div className="flex h-screen w-full flex-col bg-[#0B0C0E] text-[#EAE6DF] font-[family-name:var(--font-geist)]">
      {/* Barra superior de comparação */}
      <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 w-6 items-center justify-center bg-[#C83E2B] text-xs font-medium text-[#F6F3EC]">
            鯉
          </span>
          <span className="text-sm font-medium tracking-tight">
            Comparador 1ª Dobra
          </span>
          <span className="hidden font-[family-name:var(--font-mono)] text-xs text-[#8B867E] sm:inline">
            · Direção A vs Direção B
          </span>
        </div>

        {/* Abas mobile */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileTab("washi")}
            className={`tactile-btn rounded px-3 py-1 text-xs font-medium ${
              mobileTab === "washi"
                ? "bg-[#F6F3EC] text-[#141311]"
                : "bg-white/5 text-[#8B867E]"
            }`}
          >
            A · Washi
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("sumi")}
            className={`tactile-btn rounded px-3 py-1 text-xs font-medium ${
              mobileTab === "sumi"
                ? "bg-[#D94534] text-[#EAE6DF]"
                : "bg-white/5 text-[#8B867E]"
            }`}
          >
            B · Sumi
          </button>
        </div>

        {/* Links tela cheia desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/washi"
            className="tactile-btn rounded border border-white/15 px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[#EAE6DF] hover:border-white/35"
          >
            Abrir A (/washi) ↗
          </Link>
          <Link
            href="/sumi"
            className="tactile-btn rounded border border-white/15 px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[#EAE6DF] hover:border-white/35"
          >
            Abrir B (/sumi) ↗
          </Link>
        </div>
      </header>

      {/* Split view desktop / Single view mobile */}
      <main className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        <section
          className={`relative min-h-0 flex-col border-white/10 lg:flex lg:border-r ${
            mobileTab === "washi" ? "flex" : "hidden"
          }`}
        >
          <iframe
            src="/washi"
            title="Direção A — Washi & Hanko"
            className="h-full w-full border-0 bg-[#F6F3EC]"
          />
        </section>

        <section
          className={`relative min-h-0 flex-col lg:flex ${
            mobileTab === "sumi" ? "flex" : "hidden"
          }`}
        >
          <iframe
            src="/sumi"
            title="Direção B — Sumi & Lacquer"
            className="h-full w-full border-0 bg-[#0B0C0E]"
          />
        </section>
      </main>
    </div>
  );
}
