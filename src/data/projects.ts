export interface ProjectTheme {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  hairline: string;
  isDark: boolean;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  metric: string;
  stack: string;
  builtWith: string;
  year: string;
  honestLimit: string;
  githubUrl: string;
  nextSlug: string;
  theme: ProjectTheme;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "koi-ascii",
    index: "01",
    title: "Carpas ASCII",
    shortTitle: "KOI ASCII",
    tagline: "Simulador físico e renderização ASCII em tempo real no canvas.",
    metric: "665 linhas · Física 2D + Bayer",
    stack: "Canvas 2D · TypeScript",
    builtWith: "Feito em Canvas 2D puro (portado para React)",
    year: "2026",
    honestLimit: "Simulação client-side; FPS varia conforme resolução do terminal ASCII.",
    githubUrl: "https://github.com/DanielGodriNeto/koi-ascii",
    nextSlug: "godri-browser",
    theme: {
      bg: "#F6F3EC",
      surface: "#EFEAE0",
      ink: "#141311",
      muted: "#5A564E",
      accent: "#C83E2B",
      hairline: "rgba(20, 19, 17, 0.12)",
      isDark: false,
    },
  },
  {
    slug: "godri-browser",
    index: "02",
    title: "Godri Browser",
    shortTitle: "GODRI BROWSER",
    tagline: "Navegador dual-engine (Chromium + Servo) com UI nativa em Rust.",
    metric: "1.600+ testes automatizados",
    stack: "Rust · Chromium · Servo",
    builtWith: "Feito em Rust + motores Chromium & Servo",
    year: "2026",
    honestLimit: "Pré-release v0.3.0-beta.1; aqui você testa o fluxo de UI no browser.",
    githubUrl: "https://github.com/DanielGodriNeto/godri",
    nextSlug: "jokenpo",
    theme: {
      bg: "#0D0E11",
      surface: "#14161B",
      ink: "#EAE6DF",
      muted: "#8B867E",
      accent: "#D94534",
      hairline: "rgba(234, 230, 223, 0.12)",
      isDark: true,
    },
  },
  {
    slug: "jokenpo",
    index: "03",
    title: "Jokenpô Engine",
    shortTitle: "JOKENPÔ",
    tagline: "Motor de jogo com 5 modos jogáveis e regras validadas em Node.",
    metric: "5 modos · Lógica testada",
    stack: "TypeScript · Node · React",
    builtWith: "Feito em JS/TS com suíte de regras em Node",
    year: "2025",
    honestLimit: "Projeto acadêmico (PjBL-RA1 · 1º lugar PUCPR).",
    githubUrl: "https://github.com/DanielGodriNeto/PjBL-RA1-Jokenpo",
    nextSlug: "pulsehook",
    theme: {
      bg: "#F4F1EA",
      surface: "#EAE5DA",
      ink: "#161513",
      muted: "#625D54",
      accent: "#B83B28",
      hairline: "rgba(22, 21, 19, 0.12)",
      isDark: false,
    },
  },
  {
    slug: "pulsehook",
    index: "04",
    title: "PulseHook API",
    shortTitle: "PULSEHOOK",
    tagline: "API assíncrona de webhooks com PostgreSQL 16 e Nginx TLS 1.3.",
    metric: "113.4× speedup em 50k rows",
    stack: "FastAPI · PostgreSQL 16",
    builtWith: "Feito em Python (FastAPI) + PostgreSQL 16",
    year: "2026",
    honestLimit: "Benchmark sintético local de 50k linhas via EXPLAIN ANALYZE.",
    githubUrl: "https://github.com/DanielGodriNeto/pulsehook-api",
    nextSlug: "diamond-agent",
    theme: {
      bg: "#F2F4F3",
      surface: "#E5EAE7",
      ink: "#111614",
      muted: "#4F5D56",
      accent: "#134E3A",
      hairline: "rgba(17, 22, 20, 0.12)",
      isDark: false,
    },
  },
  {
    slug: "diamond-agent",
    index: "05",
    title: "Diamond Agent",
    shortTitle: "DIAMOND AGENT",
    tagline: "Bot autônomo de Minecraft com 14 skills em spawns inéditos.",
    metric: "71/100 runs · IC 95% 62–80%",
    stack: "Node · Mineflayer · 14 Skills",
    builtWith: "Feito em Node.js + Mineflayer (14 skills)",
    year: "2026",
    honestLimit: "Dificuldade Easy em um único mundo base (IC 95% 62–80%).",
    githubUrl: "https://github.com/DanielGodriNeto/minecraft-agent",
    nextSlug: "sql-judge",
    theme: {
      bg: "#0B1014",
      surface: "#111920",
      ink: "#E6EEF2",
      muted: "#7D919E",
      accent: "#38BDF8",
      hairline: "rgba(230, 238, 242, 0.12)",
      isDark: true,
    },
  },
  {
    slug: "sql-judge",
    index: "06",
    title: "SQL WASM Judge",
    shortTitle: "SQL WASM",
    tagline: "Juiz SQL no browser com benchmark em 60k linhas SQLite.",
    metric: "17/17 pytest · 76.8× W1",
    stack: "sql.js WASM · Python · SQLite",
    builtWith: "Feito em Python + SQLite :memory: & sql.js WASM",
    year: "2026",
    honestLimit: "Benchmark sintético em memória (60k linhas).",
    githubUrl: "https://github.com/DanielGodriNeto/HackerRank-SQL-Basic",
    nextSlug: "koi-ascii",
    theme: {
      bg: "#111214",
      surface: "#191B1F",
      ink: "#ECEAE4",
      muted: "#8C8A82",
      accent: "#D97706",
      hairline: "rgba(236, 234, 228, 0.12)",
      isDark: true,
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
