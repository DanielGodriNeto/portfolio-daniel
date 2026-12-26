"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { KoiCanvas } from "@/components/KoiCanvas";

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.slug === "koi-ascii") {
    return (
      <div className="relative h-full w-full">
        <KoiCanvas variant="washi" fishCount={6} />
        <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-2 bg-[#F6F3EC]/90 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#141311]">
          <span>ao vivo · clique na água</span>
          <span className="text-[#C83E2B]">Testar ↗</span>
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col justify-between p-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:p-7"
      style={{
        backgroundColor: project.theme.surface,
        color: project.theme.ink,
      }}
    >
      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider opacity-70">
        <span>{project.stack}</span>
        <span>{project.year}</span>
      </div>

      {/* Visual técnico específico de cada projeto */}
      <div className="my-auto py-4">
        {project.slug === "godri-browser" && (
          <div className="space-y-2.5 font-[family-name:var(--font-mono)] text-xs">
            <div className="flex items-center justify-between border border-white/15 bg-[#0D0E11] px-3 py-2">
              <span className="text-[#8B867E]">Servo Engine</span>
              <span className="text-[#D94534]">17 ms TTFB</span>
            </div>
            <div className="flex items-center justify-between border border-white/10 bg-[#0D0E11]/60 px-3 py-2">
              <span className="text-[#8B867E]">Chromium</span>
              <span>31 ms load</span>
            </div>
            <div className="pt-1 text-[11px] text-[#8B867E]">
              1.600+ testes · UI nativa Rust
            </div>
          </div>
        )}

        {project.slug === "jokenpo" && (
          <div className="grid grid-cols-3 gap-1.5 font-[family-name:var(--font-mono)] text-[11px]">
            {["Pedra", "Papel", "Tesoura", "Lagarto", "Spock", "5 Modos"].map((m, i) => (
              <div
                key={m}
                className="border px-2 py-2.5 text-center"
                style={{
                  borderColor: i === 5 ? project.theme.accent : project.theme.hairline,
                  color: i === 5 ? project.theme.accent : project.theme.ink,
                }}
              >
                {m}
              </div>
            ))}
          </div>
        )}

        {project.slug === "pulsehook" && (
          <div className="space-y-3 font-[family-name:var(--font-mono)] text-xs">
            <div>
              <div className="mb-1 flex justify-between text-[11px] opacity-65">
                <span>Seq Scan (50k)</span>
                <span>47.63 ms</span>
              </div>
              <div className="h-2 w-full bg-black/10">
                <div className="h-full w-full bg-black/30" />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[11px]">
                <span>Index Scan</span>
                <span style={{ color: project.theme.accent }}>0.42 ms (113.4×)</span>
              </div>
              <div className="h-2 w-full bg-black/10">
                <div
                  className="h-full w-[4%]"
                  style={{ backgroundColor: project.theme.accent }}
                />
              </div>
            </div>
          </div>
        )}

        {project.slug === "diamond-agent" && (
          <div className="space-y-2.5 font-[family-name:var(--font-mono)] text-xs">
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-medium" style={{ color: project.theme.accent }}>
                71/100
              </span>
              <span className="text-[11px] opacity-70">runs com diamante</span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className="h-3 border border-white/10"
                  style={{
                    backgroundColor: i < 10 ? "rgba(56,189,248,0.28)" : "transparent",
                  }}
                />
              ))}
            </div>
            <div className="text-[11px] opacity-65">14 skills autônomas · IC 95% 62–80%</div>
          </div>
        )}

        {project.slug === "sql-judge" && (
          <div className="space-y-2 font-[family-name:var(--font-mono)] text-[11px]">
            <div className="border border-white/10 bg-[#111214] p-2.5 text-[#ECEAE4]/85">
              SELECT client, SUM(total) FROM orders GROUP BY 1;
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="opacity-70">60k rows SQLite :memory:</span>
              <span style={{ color: project.theme.accent }}>76.8× W1</span>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2 border-t pt-3.5" style={{ borderColor: project.theme.hairline }}>
        <p className="text-sm font-medium leading-snug">{project.tagline}</p>
        <div className="flex items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-mono)] text-[11px] opacity-65">
            {project.builtWith}
          </p>
          <span
            className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider"
            style={{ color: project.theme.accent }}
          >
            Testar ↗
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectTrack({ isDark }: { isDark: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetScroll = el.scrollLeft;
    let currentScroll = el.scrollLeft;
    let rafId = 0;

    const applyVisuals = (scrollLeft: number, diff: number) => {
      const max = Math.max(1, el.scrollWidth - el.clientWidth);
      const ratio = Math.min(1, Math.max(0, scrollLeft / max));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${0.15 + ratio * 0.85})`;
      }
      if (!reduced) {
        const skewVal = Math.abs(diff) > 0.3 ? Math.max(-2.8, Math.min(2.8, diff * -0.025)) : 0;
        for (const card of cardRefs.current) {
          if (card) card.style.transform = `skewX(${skewVal}deg)`;
        }
      }
    };

    const tick = () => {
      const diff = targetScroll - currentScroll;
      if (Math.abs(diff) > 0.3) {
        currentScroll += diff * 0.14;
        el.scrollLeft = currentScroll;
        applyVisuals(currentScroll, diff);
        rafId = requestAnimationFrame(tick);
      } else {
        applyVisuals(el.scrollLeft, 0);
        rafId = 0;
      }
    };

    const onWheel = (e: WheelEvent) => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const atStart = el.scrollLeft <= 1 && delta < 0;
      const atEnd = el.scrollLeft >= max - 1 && delta > 0;
      if (atStart || atEnd) return;

      e.preventDefault();
      targetScroll = Math.max(0, Math.min(max, targetScroll + delta * 1.15));
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId) {
        currentScroll = el.scrollLeft;
        targetScroll = el.scrollLeft;
        applyVisuals(el.scrollLeft, 0);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 412, behavior: "smooth" });
  };

  return (
    <section id="work" className="relative w-full pb-12">
      <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] opacity-65">
            01 — 06 · Playtests &amp; Sistemas
          </span>
          <div className="hidden h-[2px] w-24 overflow-hidden bg-current/15 sm:block">
            <div
              ref={progressBarRef}
              className="h-full"
              style={{
                width: "100%",
                transformOrigin: "left",
                transform: "scaleX(0.15)",
                backgroundColor: isDark ? "#D94534" : "#C83E2B",
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider opacity-45 md:inline">
            role ou arraste
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Rolar projetos para a esquerda"
            className="tactile-btn flex h-10 w-10 items-center justify-center border border-current/20 font-[family-name:var(--font-mono)] text-xs"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Rolar projetos para a direita"
            className="tactile-btn flex h-10 w-10 items-center justify-center border border-current/20 font-[family-name:var(--font-mono)] text-xs"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-3 overflow-x-auto px-4 pb-4 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.slug}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            transition={{
              duration: 0.55,
              delay: 0.06 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group w-[300px] shrink-0 sm:w-[396px]"
          >
            <Link href={`/work/${project.slug}`} className="block">
              {/* Rótulo 11px acima do card com roll duplo no hover */}
              <div className="mb-2 flex items-center justify-between overflow-hidden font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.08em]">
                <span className="relative block h-4 overflow-hidden">
                  <span className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                    {project.index} · {project.shortTitle}
                  </span>
                  <span
                    className="block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                    style={{ color: isDark ? "#D94534" : "#C83E2B" }}
                  >
                    ABRIR PLAYTEST ↗
                  </span>
                </span>
                <span className="opacity-50">{project.year}</span>
              </div>

              {/* Card de cantos retos (0px) */}
              <div
                className="h-[380px] w-full overflow-hidden border sm:h-[460px]"
                style={{
                  borderColor: isDark ? "rgba(234,230,223,0.12)" : "rgba(20,19,17,0.12)",
                }}
              >
                <ProjectVisual project={project} />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
