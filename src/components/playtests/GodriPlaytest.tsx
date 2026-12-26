"use client";

import { useState } from "react";

interface Tab {
  id: string;
  title: string;
  engine: "Chromium" | "Servo";
  url: string;
  latency: string;
}

const INITIAL_TABS: Tab[] = [
  { id: "1", title: "godri://benchmarks", engine: "Servo", url: "godri://benchmarks", latency: "17 ms TTFB" },
  { id: "2", title: "github.com/DanielGodriNeto", engine: "Chromium", url: "https://github.com/DanielGodriNeto", latency: "31 ms load" },
];

export function GodriPlaytest() {
  const [tabs, setTabs] = useState<Tab[]>(INITIAL_TABS);
  const [activeId, setActiveId] = useState("1");
  const [privateMode, setPrivateMode] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  const toggleEngine = () => {
    setTabs((prev) =>
      prev.map((t) =>
        t.id === active.id
          ? {
              ...t,
              engine: t.engine === "Servo" ? "Chromium" : "Servo",
              latency: t.engine === "Servo" ? "31 ms load" : "17 ms TTFB",
            }
          : t
      )
    );
  };

  const addTab = () => {
    const id = String(Date.now());
    const next: Tab = {
      id,
      title: `aba-${tabs.length + 1} (Rust)`,
      engine: "Servo",
      url: "godri://new-tab",
      latency: "18 ms TTFB",
    };
    setTabs((prev) => [...prev, next]);
    setActiveId(id);
  };

  return (
    <div className="w-full border border-white/15 bg-[#14161B] text-[#EAE6DF]">
      {/* Barra de abas */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`tactile-btn px-3 py-1 font-[family-name:var(--font-mono)] text-xs ${
                tab.id === active.id
                  ? "bg-[#D94534] text-[#EAE6DF]"
                  : "bg-white/5 text-[#8B867E] hover:text-[#EAE6DF]"
              }`}
            >
              {tab.title}
            </button>
          ))}
          <button
            type="button"
            onClick={addTab}
            className="tactile-btn border border-white/15 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#8B867E] hover:text-[#EAE6DF]"
          >
            + Aba
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleEngine}
            className="tactile-btn border border-white/15 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs"
          >
            Motor: <span className="text-[#D94534]">{active.engine}</span>
          </button>
          <button
            type="button"
            onClick={() => setPrivateMode((v) => !v)}
            className={`tactile-btn border px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs ${
              privateMode ? "border-[#D94534] text-[#D94534]" : "border-white/15 text-[#8B867E]"
            }`}
          >
            {privateMode ? "Privada: ON" : "Privada: OFF"}
          </button>
          <button
            type="button"
            onClick={() => setPaletteOpen((v) => !v)}
            className="tactile-btn border border-white/15 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-[#8B867E] hover:text-[#EAE6DF]"
          >
            F2 Paleta
          </button>
        </div>
      </div>

      {/* Paleta F2 opcional */}
      {paletteOpen && (
        <div className="border-b border-white/10 bg-[#0D0E11] px-4 py-3 font-[family-name:var(--font-mono)] text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#8B867E]">⌘K / F2 · Comandos rápidos:</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleEngine();
                  setPaletteOpen(false);
                }}
                className="tactile-btn bg-white/5 px-2.5 py-1 hover:bg-white/10"
              >
                Alternar Motor ({active.engine})
              </button>
              <button
                type="button"
                onClick={() => {
                  addTab();
                  setPaletteOpen(false);
                }}
                className="tactile-btn bg-white/5 px-2.5 py-1 hover:bg-white/10"
              >
                Nova Aba Rust
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Conteúdo da aba ativa */}
      <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#8B867E]">
            Motor Ativo
          </p>
          <p className="mt-1 font-[family-name:var(--font-space)] text-2xl font-medium">
            {active.engine}
          </p>
        </div>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#8B867E]">
            Latência Medida
          </p>
          <p className="mt-1 font-[family-name:var(--font-space)] text-2xl font-medium text-[#D94534]">
            {active.latency}
          </p>
        </div>
        <div>
          <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-[#8B867E]">
            Suíte de Testes
          </p>
          <p className="mt-1 font-[family-name:var(--font-space)] text-2xl font-medium">
            1.600+ OK
          </p>
        </div>
      </div>
    </div>
  );
}
