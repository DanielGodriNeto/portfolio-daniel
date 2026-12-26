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
        <KoiCanvas variant="washi" fishCount={7} />
        <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-2 bg-[#141311] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#F6F3EC]">
          <span>ao vivo</span>
          <span className="text-[#D94534]">Testar ↗</span>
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
      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider opacity-80">
        <span>{project.stack}</span>
        <span>{project.year}</span>
      </div>

      {/* Peça visual de alto contraste */}
      <div className="my-auto py-4">
        <div
          className="font-[family-name:var(--font-space)] text-4xl font-medium tracking-tight sm:text-5xl"
          style={{ color: project.theme.accent }}
        >
          {project.slug === "godri-browser" && "17 ms"}
          {project.slug === "jokenpo" && "5 modos"}
          {project.slug === "pulsehook" && "113.4×"}
          {project.slug === "diamond-agent" && "71 / 100"}
          {project.slug === "sql-judge" && "76.8×"}
        </div>
        <div className="mt-2 font-[family-name:var(--font-mono)] text-xs opacity-80">
          {project.metric}
        </div>
      </div>

      <div className="space-y-2 border-t pt-3.5" style={{ borderColor: project.theme.hairline }}>
        <p className="text-sm font-medium leading-snug">{project.tagline}</p>
        <div className="flex items-center justify-between gap-2">
          <p className="font-[family-name:var(--font-mono)] text-[11px] opacity-75">
            {project.builtWith}
          </p>
          <span
            className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider"
            style={{ color: project.theme.accent }}
          >
            Testar ↗
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectTrack({
  isDark,
  ready = true,
}: {
  isDark: boolean;
  ready?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollApiRef = useRef<{ scrollBy: (dx: number) => void } | null>(null);
  const draggedRef = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let targetScroll = el.scrollLeft;
    let currentScroll = el.scrollLeft;
    let rafId = 0;
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let velocityX = 0;

    const applyVisuals = (scrollLeft: number, diff: number) => {
      const max = Math.max(1, el.scrollWidth - el.clientWidth);
      const ratio = Math.min(1, Math.max(0, scrollLeft / max));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${0.15 + ratio * 0.85})`;
      }
      if (!reduced) {
        const skewVal =
          Math.abs(diff) > 0.3 ? Math.max(-2.8, Math.min(2.8, diff * -0.025)) : 0;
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

    scrollApiRef.current = {
      scrollBy: (dx: number) => {
        const max = Math.max(0, el.scrollWidth - el.clientWidth);
        targetScroll = Math.max(0, Math.min(max, targetScroll + dx));
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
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

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging = true;
      draggedRef.current = false;
      startX = e.clientX;
      lastX = e.clientX;
      velocityX = 0;
      startScroll = el.scrollLeft;
      targetScroll = el.scrollLeft;
      currentScroll = el.scrollLeft;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = startX - e.clientX;
      velocityX = lastX - e.clientX;
      lastX = e.clientX;
      if (Math.abs(dx) > 5) draggedRef.current = true;
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      targetScroll = Math.max(0, Math.min(max, startScroll + dx * 1.2));
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      targetScroll = Math.max(0, Math.min(max, targetScroll + velocityX * 8));
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId && !isDragging) {
        currentScroll = el.scrollLeft;
        targetScroll = el.scrollLeft;
        applyVisuals(el.scrollLeft, 0);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="work" className="relative w-full pb-12">
      <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.16em] opacity-85">
            01 — 06 · Playtests &amp; Sistemas
          </span>
          <div className="hidden h-[2px] w-24 overflow-hidden bg-current/20 sm:block">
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
          <span className="hidden font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider opacity-65 md:inline">
            role ou arraste
          </span>
          <button
            type="button"
            onClick={() => {
              const step = (cardRefs.current[0]?.offsetWidth ?? 396) + 12;
              scrollApiRef.current?.scrollBy(-step);
            }}
            aria-label="Rolar projetos para a esquerda"
            className="tactile-btn flex h-10 w-10 items-center justify-center border border-current/30 font-[family-name:var(--font-mono)] text-xs"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => {
              const step = (cardRefs.current[0]?.offsetWidth ?? 396) + 12;
              scrollApiRef.current?.scrollBy(step);
            }}
            aria-label="Rolar projetos para a direita"
            className="tactile-btn flex h-10 w-10 items-center justify-center border border-current/30 font-[family-name:var(--font-mono)] text-xs"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex cursor-grab gap-3 overflow-x-auto px-4 pb-4 active:cursor-grabbing sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.slug}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={
              ready
                ? { opacity: 1, clipPath: "inset(0 0 0% 0)" }
                : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
            }
            transition={{
              duration: 0.55,
              delay: 0.06 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group w-[300px] shrink-0 sm:w-[396px]"
          >
            <Link
              href={`/work/${project.slug}`}
              onClick={(e) => {
                if (draggedRef.current) e.preventDefault();
              }}
              className="block"
            >
              {/* Rótulo 11px acima do card com roll duplo no hover */}
              <div className="mb-2 flex items-center justify-between overflow-hidden font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.08em]">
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
                <span className="opacity-70">{project.year}</span>
              </div>

              {/* Card de cantos retos (0px) */}
              <div
                className="h-[380px] w-full overflow-hidden border sm:h-[460px]"
                style={{
                  borderColor: isDark ? "rgba(234,230,223,0.18)" : "rgba(20,19,17,0.18)",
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
