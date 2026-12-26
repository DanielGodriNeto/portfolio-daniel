"use client";

import { useState } from "react";

const SKILLS = [
  "01 · Spawn & Inventário",
  "02 · Coletar Madeira",
  "03 · Bancada & Picareta",
  "04 · Minerar Pedra",
  "05 · Fornalha & Ferro",
  "06 · Descer Camada -58",
  "07 · Detectar Diamante",
];

export function DiamondPlaytest() {
  const [step, setStep] = useState(0);

  return (
    <div className="w-full border border-[#E6EEF2]/15 bg-[#111920] p-6 text-[#E6EEF2] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <span className="font-[family-name:var(--font-mono)] text-xs text-[#7D919E]">
          71/100 runs com diamante · Easy · 1 mundo base (IC 95% 62–80%)
        </span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % SKILLS.length)}
          className="tactile-btn bg-[#38BDF8] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#0B1014]"
        >
          Avançar Skill →
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SKILLS.map((label, idx) => (
          <div
            key={label}
            className={`border px-3 py-2.5 font-[family-name:var(--font-mono)] text-xs transition-colors ${
              idx <= step
                ? "border-[#38BDF8] bg-[#38BDF8]/10 text-[#E6EEF2]"
                : "border-white/10 text-[#7D919E]"
            }`}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
