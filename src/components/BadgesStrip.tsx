"use client";

import { motion } from "motion/react";
import { VERIFIED_BADGES } from "@/data/badges";

export function BadgesStrip({ isDark }: { isDark: boolean }) {
  const borderCol = isDark ? "rgba(234,230,223,0.12)" : "rgba(20,19,17,0.12)";

  return (
    <section
      id="badges"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div
        className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-4"
        style={{ borderColor: borderCol }}
      >
        <div>
          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] opacity-60">
            Credenciais Verificáveis
          </span>
          <h2 className="mt-1 font-[family-name:var(--font-instrument)] text-2xl tracking-tight sm:text-3xl">
            Certificações &amp; Cursos
          </h2>
        </div>
        <span className="font-[family-name:var(--font-mono)] text-[11px] opacity-55">
          8 badges públicos · clique para validar
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {VERIFIED_BADGES.map((badge, idx) => (
          <motion.a
            key={badge.id}
            href={badge.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, transform: "translateY(12px)" }}
            whileInView={{ opacity: 1, transform: "translateY(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="tactile-btn group flex flex-col justify-between border p-4 transition-colors"
            style={{ borderColor: borderCol }}
          >
            <div className="flex h-16 items-center justify-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={badge.image}
                alt={`${badge.issuer} — ${badge.course}`}
                className="max-h-12 w-auto object-contain transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="mt-4">
              <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider opacity-60">
                {badge.issuer}
              </p>
              <p className="mt-0.5 text-xs font-medium leading-snug">
                {badge.course}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
