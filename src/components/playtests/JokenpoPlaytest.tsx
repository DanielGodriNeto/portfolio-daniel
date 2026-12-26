"use client";

import { useState } from "react";

type Move = "Pedra" | "Papel" | "Tesoura" | "Lagarto" | "Spock";

const BEATS: Record<Move, Move[]> = {
  Pedra: ["Tesoura", "Lagarto"],
  Papel: ["Pedra", "Spock"],
  Tesoura: ["Papel", "Lagarto"],
  Lagarto: ["Spock", "Papel"],
  Spock: ["Tesoura", "Pedra"],
};

function pickRandomMove(list: Move[]): Move {
  return list[Math.floor(Math.random() * list.length)];
}

export function JokenpoPlaytest() {
  const [mode, setMode] = useState<3 | 5>(5);
  const [score, setScore] = useState({ you: 0, cpu: 0, draw: 0 });
  const [last, setLast] = useState<{ you: Move; cpu: Move; result: string } | null>(null);

  const moves: Move[] =
    mode === 3
      ? ["Pedra", "Papel", "Tesoura"]
      : ["Pedra", "Papel", "Tesoura", "Lagarto", "Spock"];

  const play = (you: Move) => {
    const cpu = pickRandomMove(moves);
    let result = "Empate";
    if (you !== cpu) {
      if (BEATS[you].includes(cpu)) {
        result = "Você venceu";
        setScore((s) => ({ ...s, you: s.you + 1 }));
      } else {
        result = "CPU venceu";
        setScore((s) => ({ ...s, cpu: s.cpu + 1 }));
      }
    } else {
      setScore((s) => ({ ...s, draw: s.draw + 1 }));
    }
    setLast({ you, cpu, result });
  };

  return (
    <div className="w-full border border-[#161513]/15 bg-[#EAE5DA] p-6 text-[#161513] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#161513]/10 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode(3)}
            className={`tactile-btn px-3 py-1 font-[family-name:var(--font-mono)] text-xs ${
              mode === 3 ? "bg-[#161513] text-[#F4F1EA]" : "border border-[#161513]/20"
            }`}
          >
            Clássico (3)
          </button>
          <button
            type="button"
            onClick={() => setMode(5)}
            className={`tactile-btn px-3 py-1 font-[family-name:var(--font-mono)] text-xs ${
              mode === 5 ? "bg-[#B83B28] text-[#F4F1EA]" : "border border-[#161513]/20"
            }`}
          >
            Spock (5)
          </button>
        </div>

        <div className="font-[family-name:var(--font-mono)] text-xs">
          Você <strong>{score.you}</strong> · Empate {score.draw} · CPU{" "}
          <strong>{score.cpu}</strong>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {moves.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => play(m)}
            className="tactile-btn border border-[#161513]/20 bg-[#F4F1EA] px-4 py-2.5 font-[family-name:var(--font-jakarta)] text-sm font-medium hover:border-[#B83B28] hover:text-[#B83B28]"
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-[44px] font-[family-name:var(--font-mono)] text-xs">
        {last ? (
          <span>
            Você: <strong>{last.you}</strong> vs CPU: <strong>{last.cpu}</strong> →{" "}
            <span className="text-[#B83B28]">{last.result}</span>
          </span>
        ) : (
          <span className="opacity-60">Escolha uma jogada acima para testar o motor.</span>
        )}
      </div>
    </div>
  );
}
