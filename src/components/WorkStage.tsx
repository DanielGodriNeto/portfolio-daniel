"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ProjectItem } from "@/data/projects";
import { KoiCanvas } from "@/components/KoiCanvas";
import { GodriPlaytest } from "@/components/playtests/GodriPlaytest";
import { JokenpoPlaytest } from "@/components/playtests/JokenpoPlaytest";
import { PulseHookPlaytest } from "@/components/playtests/PulseHookPlaytest";
import { DiamondPlaytest } from "@/components/playtests/DiamondPlaytest";
import { SqlJudgePlaytest } from "@/components/playtests/SqlJudgePlaytest";

function renderPlaytest(slug: string) {
  switch (slug) {
    case "koi-ascii":
      return (
        <div className="h-[460px] w-full border border-[#141311]/15 sm:h-[540px]">
          <KoiCanvas variant="washi" fishCount={10} />
        </div>
      );
    case "godri-browser":
      return <GodriPlaytest />;
    case "jokenpo":
      return <JokenpoPlaytest />;
    case "pulsehook":
      return <PulseHookPlaytest />;
    case "diamond-agent":
      return <DiamondPlaytest />;
    case "sql-judge":
      return <SqlJudgePlaytest />;
    default:
      return null;
  }
}

export function WorkStage({
  project,
  nextProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
}) {
  const { theme } = project;

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: theme.bg,
        color: theme.ink,
      }}
    >
      {/* Header minimalista */}
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="tactile-link font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider"
        >
          ← Voltar
        </Link>
        <span className="font-[family-name:var(--font-mono)] text-xs opacity-60">
          {project.index} / 06
        </span>
      </header>

      {/* Conteúdo espaçoso com coreografia em camadas */}
      <main className="mx-auto max-w-5xl px-6 pt-8 pb-20 sm:pt-14">
        <div
          className="flex flex-col justify-between gap-6 border-b pb-8 sm:flex-row sm:items-end"
          style={{ borderColor: theme.hairline }}
        >
          <motion.div
            initial={{ opacity: 0, filter: "blur(6px)", transform: "translateY(14px)" }}
            animate={{ opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em]"
              style={{ color: theme.accent }}
            >
              {project.stack}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-space)] text-4xl font-medium tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-3 max-w-xl text-base opacity-80">{project.tagline}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, transform: "translateY(8px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 text-left sm:text-right"
          >
            <div className="font-[family-name:var(--font-mono)] text-xs opacity-85">
              {project.metric}
            </div>
            <div className="mt-1 font-[family-name:var(--font-mono)] text-[11px] opacity-55">
              {project.builtWith} · {project.year}
            </div>
          </motion.div>
        </div>

        {/* Palco do Playtest */}
        <motion.section
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          {renderPlaytest(project.slug)}
          <p className="mt-3 font-[family-name:var(--font-mono)] text-[11px] opacity-55">
            Limite honesto: {project.honestLimit}
          </p>
        </motion.section>

        {/* Rodapé direto */}
        <footer
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
          style={{ borderColor: theme.hairline }}
        >
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-btn border px-4 py-2 font-[family-name:var(--font-mono)] text-xs"
            style={{ borderColor: theme.hairline }}
          >
            Ver no GitHub ↗
          </a>

          <Link
            href={`/work/${nextProject.slug}`}
            className="tactile-link font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider"
            style={{ color: theme.accent }}
          >
            Próximo: {nextProject.title} →
          </Link>
        </footer>
      </main>
    </div>
  );
}
