"use client";

import { useState } from "react";

export function PulseHookPlaytest() {
  const [indexed, setIndexed] = useState(true);

  return (
    <div className="w-full border border-[#111614]/15 bg-[#E5EAE7] p-6 text-[#111614] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111614]/10 pb-4">
        <span className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider opacity-70">
          PostgreSQL 16 · 50.000 linhas (EXPLAIN ANALYZE)
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIndexed(false)}
            className={`tactile-btn px-3 py-1 font-[family-name:var(--font-mono)] text-xs ${
              !indexed ? "bg-[#111614] text-[#F2F4F3]" : "border border-[#111614]/20"
            }`}
          >
            Sem índice
          </button>
          <button
            type="button"
            onClick={() => setIndexed(true)}
            className={`tactile-btn px-3 py-1 font-[family-name:var(--font-mono)] text-xs ${
              indexed ? "bg-[#134E3A] text-[#F2F4F3]" : "border border-[#111614]/20"
            }`}
          >
            Índice composto (113.4×)
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase opacity-65">
            Plano de Execução
          </p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-medium">
            {indexed ? "Index Scan" : "Seq Scan"}
          </p>
        </div>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase opacity-65">
            Tempo Medido
          </p>
          <p className="mt-1 font-[family-name:var(--font-space)] text-2xl font-medium text-[#134E3A]">
            {indexed ? "0.42 ms" : "47.63 ms"}
          </p>
        </div>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase opacity-65">
            Cobertura FastAPI
          </p>
          <p className="mt-1 font-[family-name:var(--font-space)] text-2xl font-medium">
            92.37%
          </p>
        </div>
      </div>
    </div>
  );
}
