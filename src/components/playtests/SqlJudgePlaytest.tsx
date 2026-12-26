"use client";

import { useState } from "react";

const QUERIES = [
  {
    id: "q1",
    label: "Top 3 clientes por receita",
    sql: "SELECT client, SUM(total) AS revenue FROM orders GROUP BY client ORDER BY revenue DESC LIMIT 3;",
    time: "0.18 ms (60k rows)",
    rows: [
      { client: "Acme Corp", revenue: "$48,200" },
      { client: "Kuro Studio", revenue: "$31,950" },
      { client: "Norte Labs", revenue: "$24,100" },
    ],
  },
  {
    id: "q2",
    label: "Latência p95 por endpoint",
    sql: "SELECT route, PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY ms) FROM traces GROUP BY route;",
    time: "0.31 ms (W1 76.8×)",
    rows: [
      { client: "/webhooks/ingest", revenue: "1.4 ms" },
      { client: "/jobs/dispatch", revenue: "2.1 ms" },
      { client: "/health", revenue: "0.3 ms" },
    ],
  },
];

export function SqlJudgePlaytest() {
  const [active, setActive] = useState(QUERIES[0]);

  return (
    <div className="w-full border border-[#ECEAE4]/15 bg-[#191B1F] p-6 text-[#ECEAE4] sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex gap-2">
          {QUERIES.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setActive(q)}
              className={`tactile-btn px-3 py-1 font-[family-name:var(--font-mono)] text-xs ${
                active.id === q.id
                  ? "bg-[#D97706] text-[#111214]"
                  : "border border-white/15 text-[#8C8A82]"
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>
        <span className="font-[family-name:var(--font-mono)] text-xs text-[#D97706]">
          {active.time}
        </span>
      </div>

      <pre className="mt-4 overflow-x-auto bg-[#111214] p-3 font-[family-name:var(--font-mono)] text-xs text-[#ECEAE4]/90">
        {active.sql}
      </pre>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {active.rows.map((r) => (
          <div
            key={r.client}
            className="flex items-center justify-between border border-white/10 px-3 py-2 font-[family-name:var(--font-mono)] text-xs"
          >
            <span className="text-[#8C8A82]">{r.client}</span>
            <span>{r.revenue}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
