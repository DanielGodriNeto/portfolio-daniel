"use client";

import { useEffect, useRef } from "react";

export type KoiVariant = "washi" | "sumi";

interface KoiCanvasProps {
  variant: KoiVariant;
  className?: string;
  fishCount?: number;
}

interface Pt {
  x: number;
  y: number;
}

interface Fish {
  s: number;
  sc: number;
  dim: number;
  L: number;
  th: number;
  ph: number;
  bp: number;
  wa: number;
  scare: number;
  flee: number;
  tn: number;
  burst: number;
  bite: number;
  hungry: boolean;
  full: number;
  rush: number;
  dvx?: number;
  dvy?: number;
  om?: number;
  sp?: number;
  pts: Pt[];
  spots: [number, number, number][];
}

interface Food {
  x: number;
  y: number;
  t0: number;
  owner: Fish | null;
}

const THEMES: Record<
  KoiVariant,
  { bg: string; body: string; spot: string; eye: string; glow: boolean }
> = {
  washi: {
    bg: "#F6F3EC",
    body: "#141311",
    spot: "#C83E2B",
    eye: "#F6F3EC",
    glow: false,
  },
  sumi: {
    bg: "#0B0C0E",
    body: "#EAE6DF",
    spot: "#D94534",
    eye: "#0B0C0E",
    glow: true,
  },
};

const SS = 2;
const RAMP = " .:-=+*#%@";
const N = 14;
const RADII = [2.0, 2.9, 3.4, 3.5, 3.3, 2.9, 2.4, 1.9, 1.5, 1.2, 0.95, 0.75, 0.6, 0.5].map(
  (r) => r * 1.2
);
const TAU = Math.PI * 2;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const hexToRgb = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const wrapAng = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const minDelta = (a: number, b: number, W: number) => {
  const d = b - a;
  return d - Math.round(d / W) * W;
};
const mod = (a: number, n: number) => ((a % n) + n) % n;

export function KoiCanvas({ variant, className = "", fishCount = 9 }: KoiCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    if (!stage || !cv) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const theme = THEMES[variant];
    const bgRgb = hexToRgb(theme.bg);
    const cbRgb = hexToRgb(theme.body);
    const csRgb = hexToRgb(theme.spot);
    const eyeRgb = hexToRgb(theme.eye);
    const whRgb: [number, number, number] = [
      cbRgb[0] + (255 - cbRgb[0]) * 0.45,
      cbRgb[1] + (255 - cbRgb[1]) * 0.45,
      cbRgb[2] + (255 - cbRgb[2]) * 0.45,
    ];

    const bodyC = document.createElement("canvas");
    const shadowC = document.createElement("canvas");
    const shO = document.createElement("canvas");
    const bo = bodyC.getContext("2d", { willReadFrequently: true });
    const so = shadowC.getContext("2d", { willReadFrequently: true });
    if (!bo || !so) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rippleStrength = 0.55;
    const speedMult = reducedMotion ? 0.25 : 0.85;

    let cols = 80;
    let rows = 40;
    let cw = 8;
    let ch = 14;
    let ratio = 1.75;
    let WH = 70;
    let L0 = 1.5;
    let GH = 70;
    let Hh = new Float32Array(0);
    let Hp = new Float32Array(0);
    let shA = new Float32Array(0);
    let fish: Fish[] = [];
    let food: Food[] = [];
    let t = 0;
    let hAcc = 0;
    let rafId = 0;
    let o: CanvasRenderingContext2D = bo;

    const cur = { x: 0, y: 0, v: 0, on: false, last: -9 };

    function kick(x: number, y: number, a: number) {
      if (!cols || !GH) return;
      a *= rippleStrength * clamp(Math.min(cols, GH) / 70, 0.3, 1);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const d = Math.hypot(dx, dy);
          if (d > 2.2) continue;
          Hh[mod(Math.floor(y) + dy, GH) * cols + mod(Math.floor(x) + dx, cols)] +=
            a * (1 - d / 2.6);
        }
      }
    }

    function waterStep() {
      const A = 0.45;
      const D = clamp(
        Math.pow(
          clamp(Math.pow(0.04, 1 / (Math.min(cols, GH) * 0.7)), 0.9, 0.978),
          2.5 - rippleStrength
        ),
        0.8,
        0.99
      );
      for (let r = 0; r < GH; r++) {
        const up = mod(r - 1, GH) * cols;
        const dn = mod(r + 1, GH) * cols;
        const rr = r * cols;
        for (let c = 0; c < cols; c++) {
          const i = rr + c;
          const h = Hh[i];
          const l = mod(c - 1, cols);
          const g = mod(c + 1, cols);
          const lap =
            (4 * (Hh[rr + l] + Hh[rr + g] + Hh[up + c] + Hh[dn + c]) +
              Hh[up + l] +
              Hh[up + g] +
              Hh[dn + l] +
              Hh[dn + g] -
              20 * h) /
            6;
          Hp[i] = (2 * h - Hp[i] + A * lap) * D;
        }
      }
      [Hh, Hp] = [Hp, Hh];
    }

    function makeFish(): Fish {
      const s = rnd(0.92, 1.0);
      const f: Fish = {
        s,
        sc: fish.length >> 2,
        dim: 1,
        L: L0 * s,
        th: rnd(0, TAU),
        ph: rnd(0, 6),
        bp: rnd(0, 6),
        wa: 0,
        scare: 0,
        flee: 0,
        tn: 0,
        burst: 1,
        bite: 0,
        hungry: Math.random() < 0.5,
        full: 0,
        rush: 0,
        pts: [],
        spots: Array.from({ length: 4 + ((Math.random() * 3) | 0) }, () => [
          rnd(1, 10),
          (Math.random() < 0.5 ? -1 : 1) * rnd(0.1, 0.5),
          rnd(1.4, 2.6),
        ]),
      };
      const hx = rnd(0, cols);
      const hy = rnd(0, WH);
      for (let i = 0; i < N; i++) {
        f.pts.push({
          x: hx - Math.cos(f.th) * i * f.L,
          y: hy - Math.sin(f.th) * i * f.L,
        });
      }
      return f;
    }

    function resize() {
      if (!stage || !cv || !ctx) return;
      const r = stage.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return;
      const dpr = window.devicePixelRatio || 1;
      cv.width = r.width * dpr;
      cv.height = r.height * dpr;
      cv.style.width = `${r.width}px`;
      cv.style.height = `${r.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const FONT = 13;
      const face = 'px "JetBrains Mono", Consolas, monospace';
      ctx.font = `14${face}`;
      const cw14 = ctx.measureText("M").width || 8.4;
      ctx.font = `${FONT}${face}`;
      ctx.textBaseline = "top";
      cw = ctx.measureText("M").width || 7.8;
      ch = FONT;
      cols = Math.max(16, Math.floor(r.width / cw));
      rows = Math.max(12, Math.floor(r.height / ch));
      ratio = ch / cw;
      WH = rows * ratio;
      bodyC.width = shadowC.width = cols * SS;
      bodyC.height = shadowC.height = rows * SS;
      GH = Math.max(3, Math.round(WH));
      Hh = new Float32Array(cols * GH);
      Hp = new Float32Array(cols * GH);
      L0 = Math.max(1, (Math.min(r.width, r.height) / cw14) * 0.27 / (N - 1));
      fish = Array.from({ length: fishCount }, makeFish);
      food = [];
    }

    function assignFood() {
      for (const p of food) {
        if (p.owner && fish.includes(p.owner) && p.owner.hungry && p.owner.scare <= 0) continue;
        p.owner = null;
        let bd = 1e9;
        for (const f of fish) {
          if (!f.hungry || f.scare > 0 || food.some((q) => q.owner === f)) continue;
          const d = Math.hypot(minDelta(f.pts[0].x, p.x, cols), minDelta(f.pts[0].y, p.y, WH));
          if (d < bd && d < 40 * f.L) {
            bd = d;
            p.owner = f;
          }
        }
      }
    }

    function update(dt: number) {
      const sm = speedMult * 0.75;
      const NR = 18 * L0;
      const SR = 10 * L0;
      if (Math.random() < dt * 0.3) kick(rnd(0, cols), rnd(0, GH), 0.35);
      food = food.filter((p) => t - p.t0 < 30);
      assignFood();

      for (const f of fish) {
        const h = f.pts[0];
        if (f.full > 0 && (f.full -= dt) <= 0) f.hungry = true;
        let pvx = 0;
        let pvy = 0;
        let slow = 1;
        const R = 4 * f.L;
        for (const g of fish) {
          if (g === f) continue;
          let bd = 1e9;
          let bx = 0;
          let by = 0;
          for (const j of [0, 3, 6, 9, 13]) {
            const q = g.pts[j];
            const dx = minDelta(h.x, q.x, cols);
            const dy = minDelta(h.y, q.y, WH);
            const d = Math.hypot(dx, dy) || 1e-6;
            if (d < bd) {
              bd = d;
              bx = dx / d;
              by = dy / d;
            }
          }
          if (bd >= R) continue;
          const w = (1 - bd / R) ** 2;
          pvx -= bx * w * 5;
          pvy -= by * w * 5;
          if (bx * Math.cos(f.th) + by * Math.sin(f.th) > 0) {
            slow = Math.min(slow, 1 - 0.6 * w);
          }
        }

        let ax = 0,
          ay = 0,
          cx = 0,
          cy = 0,
          sx = 0,
          sy = 0,
          n = 0,
          sn = 0,
          sax = 0,
          say = 0,
          scx = 0,
          scy = 0;
        for (const g of fish) {
          if (g === f) continue;
          const dx = minDelta(h.x, g.pts[0].x, cols);
          const dy = minDelta(h.y, g.pts[0].y, WH);
          const d = Math.hypot(dx, dy) || 1e-6;
          if (g.sc === f.sc && d < 60 * L0) {
            sn++;
            sax += Math.cos(g.th);
            say += Math.sin(g.th);
            scx += dx;
            scy += dy;
          } else if (d < NR) {
            n++;
            ax += Math.cos(g.th);
            ay += Math.sin(g.th);
            cx += dx;
            cy += dy;
          }
          if (d < SR) {
            sx -= (dx / d) * (1 - d / SR);
            sy -= (dy / d) * (1 - d / SR);
          }
        }

        f.wa = clamp(f.wa + rnd(-1, 1) * dt * 2, -0.8, 0.8);
        let vx = Math.cos(f.th) + Math.cos(f.th + f.wa) * 0.4;
        let vy = Math.sin(f.th) + Math.sin(f.th + f.wa) * 0.4;
        if (n) {
          const m = Math.hypot(cx, cy) || 1;
          vx += (ax / n) * 1.5 + (cx / m) * 0.25;
          vy += (ay / n) * 1.5 + (cy / m) * 0.25;
        }
        if (sn) {
          const m = Math.hypot(scx, scy) || 1;
          const pull = Math.min(1, m / sn / (12 * L0));
          vx += (sax / sn) * 2 + (scx / m) * 4 * pull;
          vy += (say / sn) * 2 + (scy / m) * 4 * pull;
        }
        if (cur.on) {
          cur.v *= Math.pow(0.2, dt);
          const dx = minDelta(cur.x, h.x, cols);
          const dy = minDelta(cur.y, h.y, WH);
          const d = Math.hypot(dx, dy) || 1;
          if (cur.v > 50 && d < 14 * L0 && f.scare <= 0) {
            f.scare = 0.8;
            f.flee = Math.atan2(-dy, -dx);
          } else if (cur.v < 20 && d < 30 * L0 && d > 3 * f.L) {
            vx += (dx / d) * 1.6 + (dy / d) * 0.9;
            vy += (dy / d) * 1.6 - (dx / d) * 0.9;
          }
        }

        const mine = food.find((p) => p.owner === f);
        let chase =
          f.scare <= 0 && f.hungry && mine
            ? { p: mine, d: Math.hypot(minDelta(h.x, mine.x, cols), minDelta(h.y, mine.y, WH)) }
            : null;
        let near = false;
        if (chase && chase.d < 40 * f.L) {
          const dx = minDelta(h.x, chase.p.x, cols);
          const dy = minDelta(h.y, chase.p.y, WH);
          const m = chase.d || 1;
          vx += (dx / m) * 2.5;
          vy += (dy / m) * 2.5;
          near = chase.d < 10 * f.L;
          if (chase.d < 2.2 * f.L) {
            food.splice(food.indexOf(chase.p), 1);
            kick(h.x, h.y, 6);
            f.bite = 0.6;
            f.hungry = false;
            f.full = rnd(6, 12);
          }
        } else {
          chase = null;
        }

        vx += sx * 3 + pvx;
        vy += sy * 3 + pvy;
        if (f.scare > 0) {
          f.scare -= dt;
          vx += Math.cos(f.flee) * 5;
          vy += Math.sin(f.flee) * 5;
        }

        if (f.dvx === undefined || f.dvy === undefined) {
          f.dvx = vx;
          f.dvy = vy;
        }
        const k = Math.min(1, dt * 3);
        f.dvx += (vx - f.dvx) * k;
        f.dvy += (vy - f.dvy) * k;
        vx = f.dvx;
        vy = f.dvy;

        const scared = f.scare > 0;
        const d = wrapAng(Math.atan2(vy, vx) - f.th);
        const turn = (scared ? 2.2 : near ? 2.2 : 0.9) * dt;
        const w = clamp(d * 2, -turn / dt, turn / dt);
        f.om = (f.om || 0) + (w - (f.om || 0)) * Math.min(1, dt * 4);
        f.th += f.om * dt;
        f.tn += (clamp(d / 0.5, -1, 1) - f.tn) * Math.min(1, dt * 4);
        f.bp += dt * 1.1;
        f.bite = Math.max(0, f.bite - dt);
        f.burst = 0.4 + 0.6 * Math.max(0, Math.sin(f.bp)) ** 2;
        if (f.rush > 0) {
          f.rush -= dt;
          if (chase) f.burst = Math.max(f.burst, 0.85);
        }

        let sp =
          6 *
          f.L *
          f.burst *
          sm *
          (scared ? 1.9 : chase ? (f.rush > 0 ? 2 : 1.25) : 1) *
          (1 - 0.4 * Math.min(1, Math.abs(d)));
        if (chase && near) sp *= 0.35 + 0.65 * Math.min(1, chase.d / (6 * f.L));
        if (f.bite > 0) sp *= 0.4;
        sp *= slow;
        f.sp = f.sp === undefined ? sp : f.sp + (sp - f.sp) * Math.min(1, dt * 3);
        sp = f.sp;

        h.x += Math.cos(f.th) * sp * dt;
        h.y += Math.sin(f.th) * sp * dt;

        const c = mod(Math.floor(h.x), cols);
        const r = mod(Math.floor(h.y), GH);
        const gx = Hh[r * cols + mod(c + 1, cols)] - Hh[r * cols + mod(c - 1, cols)];
        const gy = Hh[mod(r + 1, GH) * cols + c] - Hh[mod(r - 1, GH) * cols + c];
        h.x -= gx * 9 * dt * 6;
        h.y -= gy * 9 * dt * 6;

        const sh = (dx: number, dy: number) =>
          f.pts.forEach((p) => {
            p.x += dx;
            p.y += dy;
          });
        if (h.x < 0) sh(cols, 0);
        else if (h.x >= cols) sh(-cols, 0);
        if (h.y < 0) sh(0, WH);
        else if (h.y >= WH) sh(0, -WH);

        for (let i = 1; i < N; i++) {
          const a = f.pts[i - 1];
          const p = f.pts[i];
          const dx = p.x - a.x;
          const dy = p.y - a.y;
          const m = Math.hypot(dx, dy) || 1;
          p.x = a.x + (dx / m) * f.L;
          p.y = a.y + (dy / m) * f.L;
        }
        f.ph += dt * (3 + (sp / f.L) * 0.5);
        const tail = f.pts[N - 1];
        kick(tail.x, tail.y, ((0.05 * sp) / f.L / 6) * (f.scare > 0 ? 3 : 1));
      }

      hAcc += dt * 60;
      while (hAcc >= 1) {
        waterStep();
        hAcc--;
      }
    }

    function spinePoints(f: Fish): Pt[] {
      return f.pts.map((p, i) => {
        const a = f.pts[Math.max(0, i - 1)];
        const b = f.pts[Math.min(N - 1, i + 1)];
        const ang = Math.atan2(b.y - a.y, b.x - a.x);
        const amp = f.L * 0.7 * (0.1 + Math.pow(i / (N - 1), 1.5));
        const s = amp * (0.35 + 0.65 * f.burst) * Math.sin(f.ph - i * 0.55);
        return { x: p.x - Math.sin(ang) * s, y: p.y + Math.cos(ang) * s };
      });
    }

    function circles(rp: Pt[], f: Fish, scale: number, k: number, col?: string) {
      o.beginPath();
      for (let i = 0; i < N - 1; i++) {
        for (let s = 0; s < 3; s++) {
          const g = s / 3;
          const x = rp[i].x + (rp[i + 1].x - rp[i].x) * g;
          const y = rp[i].y + (rp[i + 1].y - rp[i].y) * g;
          const r = ((RADII[i] + (RADII[i + 1] - RADII[i]) * g) * f.L) / 3 * scale;
          o.moveTo(x + r, y);
          o.arc(x, y, r, 0, TAU);
        }
      }
      o.fillStyle = col || `rgb(${(k * f.dim) | 0},0,0)`;
      o.fill();
    }

    function fin(f: Fish, x: number, y: number, a: number, len: number, wid: number) {
      o.beginPath();
      o.ellipse(
        x + (Math.cos(a) * len) / 2,
        y + (Math.sin(a) * len) / 2,
        len / 2,
        wid / 2,
        a,
        0,
        TAU
      );
      o.fillStyle = `rgb(${(105 * f.dim) | 0},0,0)`;
      o.fill();
    }

    function drawFish(f: Fish, rp: Pt[]) {
      const k = f.L / 3;
      const brake = Math.max(0, 0.85 - f.burst);
      for (const [i, s] of [
        [2, 1],
        [2, -1],
        [6, 1],
        [6, -1],
      ] as const) {
        const a0 = Math.atan2(rp[i - 1].y - rp[i + 1].y, rp[i - 1].x - rp[i + 1].x);
        const side = i === 2 ? 1 : 0.6;
        const r = RADII[i] * k;
        const open = 0.75 + 0.25 * Math.sin(f.ph * 0.7 + s) - 0.45 * f.tn * s + 0.5 * brake;
        const a = a0 + Math.PI + s * open;
        fin(
          f,
          rp[i].x + Math.cos(a0 + Math.PI / 2) * s * r * 0.8,
          rp[i].y + Math.sin(a0 + Math.PI / 2) * s * r * 0.8,
          a,
          5.5 * k * side,
          1.8 * k * side
        );
      }
      const q = rp[N - 1];
      const ta = Math.atan2(q.y - rp[N - 3].y, q.x - rp[N - 3].x) + 0.35 * Math.sin(f.ph - N * 0.55);
      const T = 8 * k;
      const P = (da: number, m: number): [number, number] => [
        q.x + Math.cos(ta + da) * T * m,
        q.y + Math.sin(ta + da) * T * m,
      ];
      o.beginPath();
      o.moveTo(q.x, q.y);
      o.quadraticCurveTo(...P(0.15, 0.7), ...P(0.5, 1));
      o.lineTo(...P(0, 0.6));
      o.lineTo(...P(-0.5, 1));
      o.quadraticCurveTo(...P(-0.15, 0.7), q.x, q.y);
      o.fillStyle = `rgb(${(105 * f.dim) | 0},0,0)`;
      o.fill();

      circles(rp, f, 1, 90);
      circles(rp, f, 0.7, 90);
      circles(rp, f, 0.4, 75);

      o.beginPath();
      for (const [i, side, r] of f.spots) {
        const j = Math.min(N - 2, Math.floor(i));
        const g = i - j;
        const x = rp[j].x + (rp[j + 1].x - rp[j].x) * g;
        const y = rp[j].y + (rp[j + 1].y - rp[j].y) * g;
        const a = Math.atan2(rp[j + 1].y - rp[j].y, rp[j + 1].x - rp[j].x) + Math.PI / 2;
        const w = RADII[j] * k * side;
        const rr = r * k;
        o.moveTo(x + Math.cos(a) * w + rr, y + Math.sin(a) * w);
        o.arc(x + Math.cos(a) * w, y + Math.sin(a) * w, rr, 0, TAU);
      }
      o.fillStyle = "rgb(0,255,0)";
      o.fill();

      let ex = (rp[0].x + rp[1].x) / 2;
      let ey = (rp[0].y + rp[1].y) / 2;
      if (cur.on) {
        const dx = minDelta(cur.x, ex, cols);
        const dy = minDelta(cur.y, ey, WH);
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(0.5, d / 20) * k;
        ex += (dx / d) * m;
        ey += (dy / d) * m;
      }
      const ea = Math.atan2(rp[0].y - rp[1].y, rp[0].x - rp[1].x) + Math.PI / 2;
      const ew = RADII[0] * k * 0.7;
      const er = Math.max(0.9, 0.4 * k);
      o.beginPath();
      for (const s of [1, -1]) {
        const x = ex + Math.cos(ea) * ew * s;
        const y = ey + Math.sin(ea) * ew * s;
        o.moveTo(x + er, y);
        o.arc(x, y, er, 0, TAU);
      }
      o.fillStyle = "rgb(0,0,255)";
      o.fill();
    }

    function offsets(rp: Pt[], f: Fish): [number, number][] {
      const m = 9 * f.L;
      const xs = rp.map((p) => p.x);
      const ys = rp.map((p) => p.y);
      const x0 = Math.min(...xs) - m;
      const x1 = Math.max(...xs) + m;
      const y0 = Math.min(...ys) - m;
      const y1 = Math.max(...ys) + m;
      const out: [number, number][] = [];
      for (const ox of [-cols, 0, cols]) {
        for (const oy of [-WH, 0, WH]) {
          if (x1 + ox > 0 && x0 + ox < cols && y1 + oy > 0 && y0 + oy < WH) out.push([ox, oy]);
        }
      }
      return out;
    }

    function drawAll(rps: Pt[][]) {
      for (const [ctx_, shadow] of [
        [so, true],
        [bo, false],
      ] as const) {
        if (!ctx_) continue;
        o = ctx_;
        o.setTransform(1, 0, 0, 1, 0, 0);
        o.globalCompositeOperation = "source-over";
        o.fillStyle = "#000";
        o.fillRect(0, 0, bodyC.width, bodyC.height);
        o.globalCompositeOperation = "lighter";
        fish
          .map((_, i) => i)
          .sort((p, q) => fish[p].dim - fish[q].dim)
          .forEach((i) => {
            const f = fish[i];
            const sx = shadow ? 1.3 * f.s : 0;
            const sy = shadow ? 1.8 * f.s : 0;
            for (const [ox, oy] of offsets(rps[i], f)) {
              o.setTransform(SS, 0, 0, SS / ratio, (ox + sx) * SS, ((oy + sy) * SS) / ratio);
              if (shadow) {
                circles(rps[i], f, 1.05, 200);
                continue;
              }
              o.globalCompositeOperation = "source-over";
              circles(rps[i], f, 1.15, 0, "#000");
              o.globalCompositeOperation = "lighter";
              drawFish(f, rps[i]);
            }
          });
      }
    }

    function drawShadows() {
      if (!ctx) return;
      shO.width = cols;
      shO.height = rows;
      const sx = shO.getContext("2d");
      if (!sx) return;
      const img = sx.createImageData(cols, rows);
      for (let i = 0; i < shA.length; i++) img.data[i * 4 + 3] = shA[i] * 255;
      sx.putImageData(img, 0, 0);
      const dpr = window.devicePixelRatio || 1;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.filter = `blur(${0.5 * 2.5 * cw * dpr}px)`;
      ctx.drawImage(shO, 0, 0, cols * cw, rows * ch);
      ctx.restore();
    }

    function render() {
      if (!ctx || !cv || !bo || !so) return;
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, cv.width, cv.height);

      const W = cols * SS;
      const px = bo.getImageData(0, 0, W, rows * SS).data;
      const spx = so.getImageData(0, 0, W, rows * SS).data;
      const n = SS * SS * 255;
      const cellR = (c: number, r: number) => {
        c = mod(c, cols);
        r = clamp(r, 0, rows - 1);
        let a = 0;
        for (let y = 0; y < SS; y++) {
          for (let x = 0; x < SS; x++) {
            a += px[((r * SS + y) * W + c * SS + x) * 4];
          }
        }
        return a;
      };
      const mix = (a: number, b: number, f: number) => a + (b - a) * f;
      if (shA.length !== cols * rows) shA = new Float32Array(cols * rows);
      else shA.fill(0);
      const shade = (c: number, r: number, a: number) => {
        const i = r * cols + c;
        shA[i] = 1 - (1 - shA[i]) * (1 - a);
      };

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let R = 0,
            G = 0,
            B = 0,
            S = 0;
          for (let y = 0; y < SS; y++) {
            for (let x = 0; x < SS; x++) {
              const i = ((r * SS + y) * W + c * SS + x) * 4;
              R += px[i];
              G += px[i + 1];
              B += px[i + 2];
              S += spx[i];
            }
          }
          const lum = Math.max(
            0,
            Math.min(
              1,
              Math.pow(Math.min(1, (R / n) * 1.1), 0.75) +
                (BAYER[(r & 3) * 4 + (c & 3)] / 16 - 0.5) * 0.09
            )
          );
          let ch_ = " ";
          let col: [number, number, number] = bgRgb;

          if (lum > 0.05) {
            ch_ = RAMP[Math.round(lum * (RAMP.length - 1))];
            if (lum < 0.7) {
              const gx = cellR(c + 1, r) - cellR(c - 1, r);
              const gy = (cellR(c, r + 1) - cellR(c, r - 1)) / ratio;
              const mg = Math.hypot(gx, gy) / n;
              if (mg > 0.28) {
                ch_ = ["-", "\\", "|", "/"][
                  Math.round(mod(Math.atan2(gy, gx) + Math.PI / 2, Math.PI) / (Math.PI / 4)) % 4
                ];
              }
            }
            const m = Math.min(1, (G / n) * 1.6);
            const k = Math.min(1, 0.6 + 0.6 * lum);
            col = [0, 1, 2].map((j) => mix(bgRgb[j], mix(cbRgb[j], csRgb[j], m), k) | 0) as [
              number,
              number,
              number
            ];
            if (B / n > 0.22) {
              ch_ = "@";
              col = eyeRgb;
            }
          } else {
            const sh = Math.min(1, (S / n) * 1.2);
            if (sh > 0.05) shade(c, r, 0.25 * sh);
            const gr = Math.min(GH - 1, Math.floor((r + 0.5) * ratio));
            const rU = mod(gr - 1, GH) * cols + c;
            const rD = mod(gr + 1, GH) * cols + c;
            const gx = Hh[gr * cols + mod(c + 1, cols)] - Hh[gr * cols + mod(c - 1, cols)];
            const gy = Hh[rD] - Hh[rU];
            const mag = Math.hypot(gx, gy);
            const d = (gx * 0.5 + gy * 0.6) * 1.4;
            const up = Math.max(0, d);
            const dn = Math.max(0, -d);
            if (mag > 0.05 && up > dn * 0.6) {
              const a = Math.min(1, up * 1.3);
              ch_ = a > 0.85 ? "*" : a > 0.6 ? "+" : a > 0.4 ? "=" : a > 0.22 ? "-" : ":";
              col = [0, 1, 2].map((j) => mix(bgRgb[j], whRgb[j], 0.25 + 0.75 * a) | 0) as [
                number,
                number,
                number
              ];
            } else if (dn > 0.06) {
              const a = Math.min(1, dn * 1.4);
              shade(c, r, 0.25 * a);
              if (a > 0.35) {
                ch_ = ".";
                col = bgRgb.map((v) => (v * 0.85) | 0) as [number, number, number];
              }
            }
          }

          if (ch_ !== " ") {
            ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
            ctx.fillText(ch_, c * cw, r * ch);
          }
        }
      }

      drawShadows();
      ctx.fillStyle = theme.spot;
      for (const p of food) {
        ctx.fillText(Math.sin(t * 3 + p.x) > 0 ? "o" : "°", p.x * cw, p.y * cw - ch * 0.2);
      }

      if (theme.glow) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "screen";
        ctx.filter = "blur(10px)";
        ctx.globalAlpha = 0.25;
        ctx.drawImage(cv, 0, 0);
        ctx.restore();
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / cw;
      const y = (e.clientY - r.top) / cw;
      const now = performance.now() / 1000;
      if (cur.on) {
        const dt = Math.max(0.008, now - cur.last);
        cur.v += (Math.hypot(x - cur.x, y - cur.y) / dt - cur.v) * 0.3;
      }
      const px = cur.on ? cur.x : x;
      const py = cur.on ? cur.y : y;
      cur.x = x;
      cur.y = y;
      cur.on = true;
      cur.last = now;
      if (cur.v > 3) {
        const len = Math.hypot(x - px, y - py);
        const n = Math.min(80, Math.ceil(len / 0.6));
        const a = clamp(cur.v / 140, 0.04, 0.25);
        for (let i = 1; i <= n; i++) {
          kick(px + ((x - px) * i) / n, py + ((y - py) * i) / n, a);
        }
      }
    };

    const onPointerLeave = () => {
      cur.on = false;
      cur.v = 0;
    };

    const onClick = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / cw;
      const y = (e.clientY - r.top) / cw;
      for (let i = 0; i < 3; i++) {
        food.push({ x: x + rnd(-1, 1) * 4, y: y + rnd(-1, 1) * 4, t0: t, owner: null });
      }
      kick(x, y, 9);
      for (const f of fish) {
        if (
          Math.hypot(minDelta(f.pts[0].x, x, cols), minDelta(f.pts[0].y, y, WH)) < 45 * L0 &&
          f.scare <= 0
        ) {
          f.hungry = true;
          f.full = 0;
          f.rush = 4;
        }
      }
    };

    cv.addEventListener("pointermove", onPointerMove);
    cv.addEventListener("pointerleave", onPointerLeave);
    cv.addEventListener("click", onClick);

    const ro = new ResizeObserver(() => resize());
    ro.observe(stage);
    resize();

    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      update(dt);
      const rps = fish.map(spinePoints);
      drawAll(rps);
      render();
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      cv.removeEventListener("pointermove", onPointerMove);
      cv.removeEventListener("pointerleave", onPointerLeave);
      cv.removeEventListener("click", onClick);
    };
  }, [variant, fishCount]);

  return (
    <div ref={stageRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full cursor-crosshair"
        aria-label="Simulador interativo de carpas em ASCII"
      />
    </div>
  );
}
