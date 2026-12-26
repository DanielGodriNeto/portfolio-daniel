"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { KoiCanvas } from "@/components/KoiCanvas";

function ProjectEmblem({ project }: { project: ProjectItem }) {
  if (project.slug === "koi-ascii") {
    return (
      <div className="relative h-full w-full">
        <KoiCanvas variant="washi" fishCount={6} />
        <span className="pointer-events-none absolute right-3 bottom-3 bg-[#F6F3EC]/85 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[#141311]">
          ao vivo
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col justify-between p-6 sm:p-8"
      style={{
        backgroundColor: project.theme.surface,
        color: project.theme.ink,
      }}
    >
      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider opacity-70">
        <span>{project.stack}</span>
        <span>{project.index}</span>
      </div>

      {/* Emblema geométrico único por projeto */}
      <div className="my-auto flex items-center justify-center py-6">
        <svg
          viewBox="0 0 120 120"
          className="h-28 w-28 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          fill="none"
          aria-hidden="true"
        >
          {project.slug === "godri-browser" && (
            <>
              <rect x="14" y="14" width="92" height="92" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="60" cy="60" r="24" stroke={project.theme.accent} strokeWidth="2" />
              <line x1="14" y1="36" x2="106" y2="36" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            </>
          )}
          {project.slug === "jokenpo" && (
            <>
              <polygon points="60,16 102,92 18,92" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="60" cy="66" r="14" stroke={project.theme.accent} strokeWidth="2" />
            </>
          )}
          {project.slug === "pulsehook" && (
            <>
              <path
                d="M12 64 H34 L46 28 L62 92 L76 48 L88 64 H108"
                stroke={project.theme.accent}
                strokeWidth="2.5"
                strokeLinecap="square"
              />
              <rect x="12" y="18" width="96" height="84" stroke="currentColor" strokeWidth="1" opacity="0.25" />
            </>
          )}
          {project.slug === "diamond-agent" && (
            <>
              <polygon points="60,14 104,60 60,106 16,60" stroke={project.theme.accent} strokeWidth="2" />
              <polygon points="60,34 84,60 60,86 36,60" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
            </>
          )}
          {project.slug === "sql-judge" && (
            <>
              <ellipse cx="60" cy="30" rx="34" ry="12" stroke="currentColor" strokeWidth="1.5" />
              <path d="M26 30 V90 C26 97 41 102 60 102 C79 102 94 97 94 90 V30" stroke="currentColor" strokeWidth="1.5" />
              <path d="M26 60 C26 67 41 72 60 72 C79 72 94 67 94 60" stroke={project.theme.accent} strokeWidth="2" />
            </>
          )}
        </svg>
      </div>

      <div className="space-y-1.5 border-t pt-4" style={{ borderColor: project.theme.hairline }}>
        <p className="text-sm font-medium leading-snug">{project.tagline}</p>
        <p
          className="font-[family-name:var(--font-mono)] text-[11px]"
          style={{ color: project.theme.accent }}
        >
          {project.metric}
        </p>
      </div>
    </div>
  );
}

export function ProjectTrack({ isDark }: { isDark: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 408, behavior: "smooth" });
  };

  return (
    <section id="work" className="relative w-full pb-12">
      <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
        <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] opacity-60">
          01 — 06 · Playtests &amp; Sistemas
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Rolar projetos para a esquerda"
            className="tactile-btn flex h-7 w-7 items-center justify-center border border-current/20 font-[family-name:var(--font-mono)] text-xs"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Rolar projetos para a direita"
            className="tactile-btn flex h-7 w-7 items-center justify-center border border-current/20 font-[family-name:var(--font-mono)] text-xs"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-2.5 overflow-x-auto px-4 pb-4 sm:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            transition={{
              duration: 0.55,
              delay: 0.08 * idx,
              ease: [0.46, 0, 0.09, 1],
            }}
            className="group w-[300px] shrink-0 sm:w-[396px]"
          >
            <Link href={`/work/${project.slug}`} className="block">
              {/* Rótulo 11px acima da imagem com roll duplo no hover */}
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
                <span className="opacity-50">{project.stack.split("·")[0].trim()}</span>
              </div>

              {/* Card de cantos retos (0px) estilo Michel Thomaz */}
              <div
                className="h-[380px] w-full overflow-hidden border sm:h-[460px]"
                style={{
                  borderColor: isDark ? "rgba(234,230,223,0.12)" : "rgba(20,19,17,0.12)",
                }}
              >
                <ProjectEmblem project={project} />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
