"use client";

import { useEffect, useRef } from "react";

/**
 * Gutter creatures
 * ─────────────────
 * Sea creatures (sharks + fish) drawn as ASCII-glyph tiles on a single fixed
 * canvas. Geckos and butterflies are kept as a draft set: flip CREATURE_SET
 * to "land" to bring them back.
 * They only live in the empty gutters either side of the centred app frame.
 *
 *  - move the pointer near one and it scurries / flutters away
 *  - click in a gutter to drop a crumb (ripple + food); they come to eat it
 *
 * Pure canvas + rAF, no dependencies. Static single frame under
 * prefers-reduced-motion. Colours follow the active theme tokens.
 */

type Rgb = [number, number, number];
type Region = { x0: number; x1: number };

export type CreatureType = "gecko" | "butterfly" | "shark" | "fish";

export type GutterCreatureConfig = {
  /**
   * Pilihan 1: Tampilkan satu jenis hewan saja dengan jumlah tertentu.
   * Contoh: { type: "gecko", count: 3 }
   */
  type?: CreatureType;
  count?: number;

  /**
   * Pilihan 2: Tentukan kombinasi spesifik jumlah tiap hewan.
   * Contoh: { counts: { gecko: 3, butterfly: 1 } }
   */
  counts?: Partial<Record<CreatureType, number>>;

  /**
   * Pilihan 3: Gunakan preset bawaan ("land" = gecko + butterfly, "sea" = shark + fish).
   * Digunakan jika type / counts tidak ditentukan.
   */
  preset?: "land" | "sea";
};

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * KONFIGURASI HEWAN GUTTER
 * Ubah opsi di bawah ini sesuai keinginan:
 * - Menampilkan 3 gecko saja:
 *     export const CREATURE_CONFIG: GutterCreatureConfig = { type: "gecko", count: 3 };
 * - Menampilkan 2 butterfly saja:
 *     export const CREATURE_CONFIG: GutterCreatureConfig = { type: "butterfly", count: 2 };
 * - Menampilkan 1 hiu (shark) & 4 ikan (fish):
 *     export const CREATURE_CONFIG: GutterCreatureConfig = { counts: { shark: 1, fish: 4 } };
 * - Menggunakan preset bawaan:
 *     export const CREATURE_CONFIG: GutterCreatureConfig = { preset: "land" };
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const CREATURE_CONFIG: GutterCreatureConfig = {
  type: "gecko",
  count: 4,
};

const FRAME_W = 1088; // matches max-w-[68rem] of the app frame
const MIN_VW = 1260; // matches the breakpoint used by CanvasSidebars
const CW = 5; // tile width (px) - high-density micro-glyph grid
const CH = 8; // tile height (px)
const GLYPHS = ".tSX%@#";
const FRAME_MS = 1000 / 30;
const INTERACTIVE = "a, button, input, textarea, select, label, summary, [role='button']";

interface Palette {
  accent: Rgb;
  gray: Rgb;
  fg: Rgb;
}
interface Food {
  x: number;
  y: number;
  life: number;
  nectar: number;
}
interface Ripple {
  x: number;
  y: number;
  age: number;
}
interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  glyph: string;
}
interface World {
  vw: number;
  vh: number;
  regions: Region[];
  pointer: { x: number; y: number; on: boolean };
  food: Food[];
  ripples: Ripple[];
  bubbles: Bubble[];
  time: number;
  pal: Palette;
}
interface Steer {
  fleeing: boolean;
  target: Food | null;
  dist: number;
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function hash(x: number, y: number, s: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** A line glyph following a direction in screen space. */
function lineGlyph(dx: number, dy: number) {
  const d = Math.hypot(dx, dy) || 1;
  if (Math.abs(dy) < 0.38 * d) return "-";
  if (Math.abs(dx) < 0.38 * d) return "|";
  return dx * dy > 0 ? "\\" : "/";
}

function parseHex(raw: string, fallback: Rgb): Rgb {
  const m = raw.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return fallback;
  let h = m[1];
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  return {
    accent: parseHex(cs.getPropertyValue("--accent"), [234, 108, 31]),
    gray: parseHex(cs.getPropertyValue("--fg-3"), [133, 134, 140]),
    fg: parseHex(cs.getPropertyValue("--fg"), [28, 28, 31]),
  };
}

let segT = 0;
/** Distance from a point to a segment; the segment parameter lands in `segT`. */
function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1);
  segT = t;
  return Math.hypot(ax + dx * t - px, ay + dy * t - py);
}

/** Draws one ASCII tile: a tinted cell with a glyph etched on top. */
function paint(
  ctx: CanvasRenderingContext2D,
  col: number,
  row: number,
  tile: Rgb,
  tileA: number,
  glyph: string,
  ink: Rgb,
  inkA: number
) {
  const x = col * CW;
  const y = row * CH;
  ctx.fillStyle = `rgba(${tile[0]},${tile[1]},${tile[2]},${tileA.toFixed(3)})`;
  ctx.fillRect(x + 0.5, y + 0.5, CW - 1, CH - 1);
  if (glyph) {
    ctx.fillStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${inkA.toFixed(3)})`;
    ctx.fillText(glyph, x + CW / 2, y + CH / 2 + 0.5);
  }
}

const pickGlyph = (shade: number, col: number, row: number, seed: number) =>
  GLYPHS[Math.floor(clamp(shade * 0.85 + hash(col, row, seed) * 0.4, 0, 0.999) * GLYPHS.length)];

/* ───────────────────────────── Agent (shared steering) ───────────────────────────── */

class Agent {
  heading = rand(0, Math.PI * 2);
  want = this.heading;
  speed = 0;

  constructor(
    public x: number,
    public y: number,
    public region: number,
    public size: number
  ) { }

  protected steer(
    w: World,
    dt: number,
    o: { turn: number; fleeR: number; foodR: number; wander: number }
  ): Steer {
    const reg = w.regions[this.region];
    this.want += (Math.random() - 0.5) * o.wander * dt;
    let vx = Math.cos(this.want);
    let vy = Math.sin(this.want);

    // Soft walls keep each creature inside its own gutter.
    const m = 36;
    if (this.x < reg.x0 + m) vx += ((reg.x0 + m - this.x) / m) * 2.5;
    if (this.x > reg.x1 - m) vx -= ((this.x - (reg.x1 - m)) / m) * 2.5;
    if (this.y < m) vy += ((m - this.y) / m) * 2.5;
    if (this.y > w.vh - m) vy -= ((this.y - (w.vh - m)) / m) * 2.5;

    // Nearest crumb in this gutter.
    let target: Food | null = null;
    let dist = o.foodR;
    for (const f of w.food) {
      if (f.x < reg.x0 - 24 || f.x > reg.x1 + 24) continue;
      const d = Math.hypot(f.x - this.x, f.y - this.y);
      if (d < dist) {
        dist = d;
        target = f;
      }
    }
    if (target) {
      vx += ((target.x - this.x) / (dist || 1)) * 2.2;
      vy += ((target.y - this.y) / (dist || 1)) * 2.2;
    }

    // Startled by the pointer.
    let fleeing = false;
    if (w.pointer.on) {
      const dx = this.x - w.pointer.x;
      const dy = this.y - w.pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < o.fleeR && d > 0.01) {
        const k = (1 - d / o.fleeR) * 5;
        vx += (dx / d) * k;
        vy += (dy / d) * k;
        fleeing = true;
      }
    }

    const desired = Math.atan2(vy, vx);
    const maxTurn = o.turn * dt * (fleeing ? 2 : 1);
    this.heading += clamp(angleDiff(this.heading, desired), -maxTurn, maxTurn);
    this.want = desired;
    return { fleeing, target, dist };
  }

  protected advance(dt: number, goal: number, w: World) {
    this.speed += (goal - this.speed) * Math.min(1, dt * 5);
    const step = this.speed * dt;
    const reg = w.regions[this.region];
    this.x = clamp(this.x + Math.cos(this.heading) * step, reg.x0, reg.x1);
    this.y = clamp(this.y + Math.sin(this.heading) * step, 8, w.vh - 8);
    return step;
  }
}

/* ───────────────────────────────────── Gecko ───────────────────────────────────── */

const SPINE = 20;
const FRONT_NODE = 4; // shoulders
const REAR_NODE = 11; // hips

/** Half-width (as a fraction of length): snout, wide skull, neck, shoulders, belly, waist, hips, tail. */
const GECKO_PROFILE: [number, number][] = [
  [0, 0.028],
  [0.035, 0.05],
  [0.1, 0.074],
  [0.17, 0.058],
  [0.25, 0.084],
  [0.4, 0.092],
  [0.5, 0.076],
  [0.57, 0.07],
  [0.7, 0.046],
  [0.85, 0.022],
  [1, 0.004],
];

function geckoHalfWidth(s: number) {
  for (let i = 1; i < GECKO_PROFILE.length; i++) {
    const [s1, w1] = GECKO_PROFILE[i];
    if (s <= s1) {
      const [s0, w0] = GECKO_PROFILE[i - 1];
      return w0 + ((w1 - w0) * (s - s0)) / (s1 - s0);
    }
  }
  return GECKO_PROFILE[GECKO_PROFILE.length - 1][1];
}

class Gecko extends Agent {
  private xs: number[] = [];
  private ys: number[] = [];
  private phase = rand(0, 6);
  private pause = 0;
  private nextPause = rand(1, 4);
  private seed = Math.floor(rand(1, 999));

  constructor(x: number, y: number, region: number, size: number) {
    super(x, y, region, size);
    this.reset();
  }

  reset() {
    const seg = this.size / (SPINE - 1);
    this.xs = [];
    this.ys = [];
    for (let i = 0; i < SPINE; i++) {
      this.xs.push(this.x - Math.cos(this.heading) * seg * i);
      this.ys.push(this.y - Math.sin(this.heading) * seg * i);
    }
  }

  update(w: World, dt: number) {
    const s = this.steer(w, dt, { turn: 2.4, fleeR: 130, foodR: 380, wander: 5 });

    // Geckos stop-and-go.
    this.nextPause -= dt;
    if (this.pause > 0) this.pause -= dt;
    else if (!s.fleeing && this.nextPause <= 0) {
      this.pause = rand(0.6, 1.8);
      this.nextPause = rand(2.5, 6);
    }
    const goal = s.fleeing ? 130 : this.pause > 0 && !s.target ? 0 : 28;
    const step = this.advance(dt, goal, w);
    this.phase += step * 0.11;

    if (s.target && s.dist < 12) w.food = w.food.filter((f) => f !== s.target);

    const seg = this.size / (SPINE - 1);
    this.xs[0] = this.x;
    this.ys[0] = this.y;
    for (let i = 1; i < SPINE; i++) {
      const dx = this.xs[i] - this.xs[i - 1];
      const dy = this.ys[i] - this.ys[i - 1];
      const d = Math.hypot(dx, dy) || 1;
      this.xs[i] = this.xs[i - 1] + (dx / d) * seg;
      this.ys[i] = this.ys[i - 1] + (dy / d) * seg;
    }
  }

  draw(ctx: CanvasRenderingContext2D, w: World) {
    const L = this.size;
    const { accent, gray, fg } = w.pal;
    const moving = clamp(this.speed / 28, 0, 1.4);
    const amp = L * 0.028 * moving;

    // Spine with a walking undulation (stronger towards the tail), plus tangents.
    const rx: number[] = [];
    const ry: number[] = [];
    const tx: number[] = [];
    const ty: number[] = [];
    for (let i = 0; i < SPINE; i++) {
      const a = Math.max(0, i - 1);
      const b = Math.min(SPINE - 1, i + 1);
      let dx = this.xs[a] - this.xs[b];
      let dy = this.ys[a] - this.ys[b];
      const d = Math.hypot(dx, dy) || 1;
      dx /= d;
      dy /= d;
      tx.push(dx);
      ty.push(dy);
      const off = Math.sin(this.phase - i * 0.5) * amp * (0.3 + (i / SPINE) * 1.3);
      rx.push(this.xs[i] - dy * off);
      ry.push(this.ys[i] + dx * off);
    }

    // Limbs as thin segments: upper leg, lower leg, then four splayed toes per foot.
    const limbs: number[][] = []; // [ax, ay, bx, by, radius]
    const feet: [number, number][] = [];
    const legR = Math.max(2.6, L * 0.02);
    const toeR = Math.max(1.8, L * 0.014);
    for (const node of [FRONT_NODE, REAR_NODE]) {
      const rear = node === REAR_NODE;
      const s = node / (SPINE - 1);
      for (const sg of [1, -1]) {
        const nx = -ty[node] * sg;
        const ny = tx[node] * sg;
        const swing =
          Math.sin(this.phase + (sg > 0 ? 0 : Math.PI) + (rear ? Math.PI : 0)) * moving;
        const fwd = (rear ? -1 : 1) * 0.04 + swing * 0.055; // fore/aft reach
        const rootX = rx[node] + nx * geckoHalfWidth(s) * L * 0.8;
        const rootY = ry[node] + ny * geckoHalfWidth(s) * L * 0.8;
        const kneeX = rootX + nx * L * 0.1 + tx[node] * fwd * L;
        const kneeY = rootY + ny * L * 0.1 + ty[node] * fwd * L;
        const footX = kneeX + nx * L * 0.04 + tx[node] * (fwd * 0.9 + (rear ? -0.02 : 0.03)) * L;
        const footY = kneeY + ny * L * 0.04 + ty[node] * (fwd * 0.9 + (rear ? -0.02 : 0.03)) * L;
        limbs.push([rootX, rootY, kneeX, kneeY, legR]);
        limbs.push([kneeX, kneeY, footX, footY, legR * 0.9]);
        feet.push([footX, footY]);

        // Toes fan out from the foot along the lower-leg direction.
        const base = Math.atan2(footY - kneeY, footX - kneeX);
        for (const spread of [-0.75, -0.25, 0.25, 0.75]) {
          const ang = base + spread;
          limbs.push([
            footX,
            footY,
            footX + Math.cos(ang) * L * 0.05,
            footY + Math.sin(ang) * L * 0.05,
            toeR,
          ]);
        }
      }
    }

    // Eyes sit on the skull; nostrils at the snout; the tongue flicks now and then.
    const eyeS = 1 / (SPINE - 1) + 0.01;
    const eyes: [number, number][] = [-1, 1].map((sg) => [
      rx[1] + -ty[1] * sg * geckoHalfWidth(eyeS) * L * 0.78,
      ry[1] + tx[1] * sg * geckoHalfWidth(eyeS) * L * 0.78,
    ]);
    const nostrils: [number, number][] = [-1, 1].map((sg) => [
      rx[0] + tx[0] * L * 0.012 + -ty[0] * sg * L * 0.014,
      ry[0] + ty[0] * L * 0.012 + tx[0] * sg * L * 0.014,
    ]);
    const flick = clamp((Math.sin(w.time * 1.3 + this.seed) - 0.88) * 8, 0, 1);
    const tongue = flick > 0 ? L * (0.04 + 0.14 * flick) : 0;
    const tongueX = rx[0] + tx[0] * (L * 0.03 + tongue);
    const tongueY = ry[0] + ty[0] * (L * 0.03 + tongue);

    // Bounding box in cells.
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    const grow = (x: number, y: number) => {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    };
    for (let i = 0; i < SPINE; i++) grow(rx[i], ry[i]);
    for (const l of limbs) {
      grow(l[0], l[1]);
      grow(l[2], l[3]);
    }
    grow(tongueX, tongueY);
    const pad = L * 0.12 + CW;
    const c0 = Math.max(0, Math.floor((minX - pad) / CW));
    const c1 = Math.floor((maxX + pad) / CW);
    const r0 = Math.max(0, Math.floor((minY - pad) / CH));
    const r1 = Math.floor((maxY + pad) / CH);

    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const cx = (col + 0.5) * CW;
        const cy = (row + 0.5) * CH;

        // Eyes: golden iris ring around a slit pupil.
        let done = false;
        for (const [ex, ey] of eyes) {
          const d = Math.hypot(cx - ex, cy - ey);
          if (d < CW * 0.6) {
            paint(ctx, col, row, fg, 0.75, "|", accent, 0.95);
            done = true;
            break;
          }
          if (d < CW * 1.15) {
            paint(ctx, col, row, accent, 0.6, "o", fg, 0.9);
            done = true;
            break;
          }
        }
        if (done) continue;
        for (const [nx, ny] of nostrils) {
          if (Math.hypot(cx - nx, cy - ny) < CW * 0.5) {
            paint(ctx, col, row, fg, 0.5, ".", fg, 0.9);
            done = true;
            break;
          }
        }
        if (done) continue;

        // Body: nearest spine segment decides length position and side.
        let bestR = Infinity;
        let bestS = 0;
        let across = 0;
        for (let i = 0; i < SPINE - 1; i++) {
          const d = segDist(cx, cy, rx[i], ry[i], rx[i + 1], ry[i + 1]);
          const s = (i + segT) / (SPINE - 1);
          const ratio = d / (geckoHalfWidth(s) * L);
          if (ratio < bestR) {
            bestR = ratio;
            bestS = s;
            const cross = (cx - rx[i]) * (ry[i + 1] - ry[i]) - (cy - ry[i]) * (rx[i + 1] - rx[i]);
            across = cross > 0 ? ratio : -ratio;
          }
        }

        if (bestR < 1 - 0.14 * hash(col, row, this.seed)) {
          const shade = 1 - bestR * bestR * 0.8;
          const edge = bestR > 0.8; // pale flank / belly line
          let tile: Rgb = gray;
          let tileA = 0.18 + 0.4 * shade;
          let glyph = pickGlyph(shade, col, row, this.seed);
          let inkA = 0.42;

          if (bestS > 0.62) {
            // Banded tail.
            const band = Math.floor(bestS * 20) % 2 === 0;
            tile = band ? accent : gray;
            tileA = (band ? 0.42 : 0.26) + 0.2 * shade;
          } else if (
            bestS > 0.17 &&
            Math.sin(bestS * Math.PI * 5 + this.seed) > 0.15 &&
            Math.abs(across) < 0.78
          ) {
            // Saddle patches across the back.
            tile = accent;
            tileA = 0.26 + 0.5 * shade;
          }

          if (edge) {
            tileA *= 0.55;
            glyph = ".";
          } else if (Math.abs(across) < 0.12 && bestS > 0.08 && bestS < 0.9) {
            glyph = ":"; // dorsal stripe
            inkA = 0.75;
          } else if (bestS < 0.62 && hash(col, row, this.seed + 9) > 0.86) {
            glyph = "o"; // tubercles
            inkA = 0.65;
          }
          paint(ctx, col, row, tile, tileA, glyph, fg, inkA);
          continue;
        }

        // Tongue.
        if (tongue > 0 && segDist(cx, cy, rx[0] + tx[0] * L * 0.03, ry[0] + ty[0] * L * 0.03, tongueX, tongueY) < 2.4) {
          paint(ctx, col, row, accent, 0.0, "~", accent, 0.95);
          continue;
        }

        // Foot pads, then limbs.
        let pad2 = false;
        for (const [fx, fy] of feet) {
          if (Math.hypot(cx - fx, cy - fy) < CW * 0.9) {
            paint(ctx, col, row, gray, 0.4, "o", fg, 0.7);
            pad2 = true;
            break;
          }
        }
        if (pad2) continue;
        for (const l of limbs) {
          if (segDist(cx, cy, l[0], l[1], l[2], l[3]) < l[4]) {
            paint(ctx, col, row, gray, 0.16, lineGlyph(l[2] - l[0], l[3] - l[1]), fg, 0.62);
            break;
          }
        }
      }
    }
  }
}

/* ─────────────────────────────────── Butterfly ─────────────────────────────────── */

type Pt = [number, number];

/*
 * Wing outlines in wing space, at full spread: x runs along the body (+ is
 * toward the head), y is the distance out from the body. Units are fractions
 * of the wingspan size.
 */
const FORE_WING: Pt[] = [
  [0.03, 0.02],
  [0.17, 0.1],
  [0.28, 0.3],
  [0.27, 0.5],
  [0.17, 0.6],
  [0.04, 0.55],
  [-0.06, 0.42],
  [-0.09, 0.24],
  [-0.05, 0.06],
];
const HIND_WING: Pt[] = [
  [-0.05, 0.04],
  [-0.1, 0.22],
  [-0.18, 0.4],
  [-0.3, 0.44],
  [-0.38, 0.34],
  [-0.44, 0.2],
  [-0.58, 0.16], // swallowtail tail
  [-0.46, 0.1],
  [-0.3, 0.04],
];

function inPoly(poly: Pt[], x: number, y: number) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Is (x, y) inside `poly` shrunk by factor `s` towards the point (rx, ry)? */
function inShrunk(poly: Pt[], rx: number, ry: number, s: number, x: number, y: number) {
  return inPoly(poly, rx + (x - rx) / s, ry + (y - ry) / s);
}

class Butterfly extends Agent {
  private flap = rand(0, 6);
  private seed = Math.floor(rand(1, 999));
  private variant = Math.random() < 0.5 ? 0 : 1;

  update(w: World, dt: number) {
    const s = this.steer(w, dt, { turn: 3.4, fleeR: 110, foodR: 320, wander: 7 });
    let goal = s.fleeing ? 120 : 34;
    let rate = s.fleeing ? 20 : 11;
    if (s.target && s.dist < 22) {
      goal = 10;
      rate = 7;
      s.target.nectar -= dt;
    }
    this.advance(dt, goal, w);
    // Keep the wingtips out of the centre column.
    const reg = w.regions[this.region];
    const inset = this.size * 0.6;
    if (reg.x1 - reg.x0 > inset * 2) this.x = clamp(this.x, reg.x0 + inset, reg.x1 - inset);
    this.flap += dt * rate;
  }

  draw(ctx: CanvasRenderingContext2D, w: World) {
    const W = this.size;
    const { accent, gray, fg } = w.pal;
    const f = 0.2 + 0.8 * Math.abs(Math.cos(this.flap)); // wing spread
    const cos = Math.cos(this.heading);
    const sin = Math.sin(this.heading);
    const extent = W * 0.75;
    const c0 = Math.max(0, Math.floor((this.x - extent) / CW));
    const c1 = Math.floor((this.x + extent) / CW);
    const r0 = Math.max(0, Math.floor((this.y - extent) / CH));
    const r1 = Math.floor((this.y + extent) / CH);
    const bodyW = Math.max(2, W * 0.035);

    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const dx = (col + 0.5) * CW - this.x;
        const dy = (row + 0.5) * CH - this.y;
        const u = dx * cos + dy * sin; // along the heading
        const v = -dx * sin + dy * cos; // across it
        const av = Math.abs(v);
        const a = u / W;

        // Antennae: two thin curved strokes with clubbed tips.
        if (u > W * 0.2 && u < W * 0.44) {
          const t = (u - W * 0.2) / (W * 0.24);
          const ax = W * (0.02 + 0.13 * t * t + 0.03 * t);
          if (Math.abs(av - ax) < Math.max(1.6, W * 0.012)) {
            paint(ctx, col, row, gray, 0.0, t > 0.82 ? "o" : v * sin > 0 ? "/" : "\\", fg, 0.7);
            continue;
          }
        }

        // Body: head, thorax and a tapering segmented abdomen.
        const abdomenW = bodyW * (0.55 + 0.45 * smoothstep(-0.36, 0.0, a));
        const inHead = u > W * 0.14 && u <= W * 0.22 && av < bodyW * 0.95;
        const inThorax = u > -W * 0.02 && u <= W * 0.14 && av < bodyW * 1.25;
        const inAbdomen = u > -W * 0.36 && u <= -W * 0.02 && av < abdomenW;
        if (inHead || inThorax || inAbdomen) {
          const glyph = inHead
            ? "O"
            : inThorax
              ? "@"
              : Math.floor((-u / W) * 22) % 2 === 0
                ? "="
                : "-";
          paint(ctx, col, row, inAbdomen ? gray : fg, inAbdomen ? 0.5 : 0.4, glyph, fg, 0.85);
          continue;
        }

        // Wings: unfold the lateral axis by the current spread, then test outlines.
        const b = Math.max(0, av - bodyW * 0.6) / (W * f);
        const sc = (rx: number, poly: Pt[], s: number) => inShrunk(poly, rx, 0, s, a, b);
        const onFore = sc(0.0, FORE_WING, 1);
        const onHind = !onFore && sc(-0.05, HIND_WING, 1);
        if (!onFore && !onHind) continue;

        const poly = onFore ? FORE_WING : HIND_WING;
        const rootX = onFore ? 0.0 : -0.05;
        const core = sc(rootX, poly, 0.6);
        const mid = sc(rootX, poly, 0.82);
        const pastRoot = Math.hypot(a - rootX, b) > 0.12; // fuzzy hairs near the body

        // Eyespot on each hindwing, pale dots along the forewing margin.
        let spot = 0;
        if (onHind) {
          const d = Math.hypot(a + 0.26, b - 0.27);
          spot = d < 0.045 ? 2 : d < 0.095 ? 1 : 0;
        } else {
          const d1 = Math.hypot(a - 0.2, b - 0.46);
          const d2 = Math.hypot(a - 0.1, b - 0.5);
          if (d1 < 0.04 || d2 < 0.032) spot = 3;
        }

        const shade = clamp(1 - Math.hypot(a - rootX, b) * 0.9, 0.15, 1);
        const seed = this.seed + (onFore ? 0 : 1);
        const accentFirst = this.variant === 0;

        if (spot === 2) {
          paint(ctx, col, row, fg, 0.55, "@", accent, 0.95);
        } else if (spot === 1) {
          paint(ctx, col, row, accent, 0.65, "o", fg, 0.85);
        } else if (spot === 3) {
          paint(ctx, col, row, fg, 0.28, ".", fg, 0.9);
        } else if (!mid) {
          // Dark wing margin.
          paint(ctx, col, row, gray, 0.72, pickGlyph(0.9, col, row, seed), fg, 0.8);
        } else if (!pastRoot) {
          paint(ctx, col, row, gray, 0.4, "%", fg, 0.55);
        } else {
          // Radial veins over the wing membrane.
          const ang = Math.atan2(b, a - rootX);
          const vein = core && Math.abs(Math.sin(ang * 4.5)) < 0.1;
          const base = core && !accentFirst ? gray : accent;
          const tileA = core ? 0.22 + 0.3 * shade : 0.38 + 0.2 * shade;
          if (vein) paint(ctx, col, row, base, tileA * 0.7, lineGlyph(dx, dy), fg, 0.62);
          else paint(ctx, col, row, base, tileA, pickGlyph(shade, col, row, seed), fg, 0.42);
        }
      }
    }
  }
}

/* ───────────────────────────────────── Shark ───────────────────────────────────── */

const SHARK_SPINE = 34;

/** Detailed biological cross-sections (fraction of length, top view):
 * 0.00: pointed conical rostrum apex
 * 0.03: expanding snout / ampullae zone
 * 0.08: nostrils (nares) & jaw start
 * 0.14: cranial orbit (eyes)
 * 0.22: gill chamber (5 gill slits)
 * 0.32: pectoral girdle
 * 0.42: maximum thoracic girth (anterior to 1st dorsal)
 * 0.54: abdominal taper
 * 0.64: pelvic girdle & pelvic fins
 * 0.74: 2nd dorsal & anal fin zone
 * 0.84: caudal peduncle narrowing
 * 0.92: horizontal caudal keels (lateral stabilizer bulge)
 * 0.97: precaudal pit (pinch notch before tail)
 * 1.00: caudal fin root
 */
const SHARK_PROFILE: [number, number][] = [
  [0.0, 0.008],
  [0.03, 0.028],
  [0.08, 0.052],
  [0.14, 0.074],
  [0.22, 0.086],
  [0.32, 0.096],
  [0.42, 0.098],
  [0.54, 0.084],
  [0.64, 0.065],
  [0.74, 0.046],
  [0.84, 0.028],
  [0.92, 0.034],
  [0.97, 0.016],
  [1.0, 0.01],
];

function sharkHalfWidth(s: number) {
  for (let i = 1; i < SHARK_PROFILE.length; i++) {
    const [s1, w1] = SHARK_PROFILE[i];
    if (s <= s1) {
      const [s0, w0] = SHARK_PROFILE[i - 1];
      return w0 + ((w1 - w0) * (s - s0)) / (s1 - s0);
    }
  }
  return SHARK_PROFILE[SHARK_PROFILE.length - 1][1];
}

class Shark extends Agent {
  private xs: number[] = [];
  private ys: number[] = [];
  private phase = rand(0, 6);
  private seed = Math.floor(rand(1, 999));
  private bubbleTimer = 0;

  constructor(x: number, y: number, region: number, size: number) {
    super(x, y, region, size);
    const seg = this.size / (SHARK_SPINE - 1);
    for (let i = 0; i < SHARK_SPINE; i++) {
      this.xs.push(this.x - Math.cos(this.heading) * seg * i);
      this.ys.push(this.y - Math.sin(this.heading) * seg * i);
    }
  }

  update(w: World, dt: number) {
    const s = this.steer(w, dt, { turn: 1.6, fleeR: 130, foodR: 440, wander: 3.2 });
    // Continuous carangiform swimming propulsion with burst when chasing or fleeing
    const goal = s.fleeing ? 135 : s.target ? 52 : 36;
    const step = this.advance(dt, goal, w);
    this.phase += step * 0.085 + dt * 1.4;

    if (s.target && s.dist < 16) {
      w.food = w.food.filter((f) => f !== s.target);
      // Feeding flurry bubbles
      for (let k = 0; k < 4; k++) {
        w.bubbles.push({
          x: this.x + rand(-6, 6),
          y: this.y + rand(-6, 6),
          vx: rand(-12, 12),
          vy: -rand(14, 30),
          age: 0,
          maxAge: rand(0.8, 1.6),
          glyph: Math.random() < 0.5 ? "o" : "°",
        });
      }
    }

    // Emit gentle wake bubbles from tail
    this.bubbleTimer += dt;
    if (this.bubbleTimer > (s.fleeing ? 0.08 : 0.22) && w.bubbles.length < 50) {
      this.bubbleTimer = 0;
      const tl = SHARK_SPINE - 1;
      w.bubbles.push({
        x: this.xs[tl] + (Math.random() - 0.5) * 8,
        y: this.ys[tl] + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 6,
        vy: -rand(8, 22),
        age: 0,
        maxAge: rand(0.9, 1.8),
        glyph: Math.random() < 0.6 ? "." : "°",
      });
    }

    const seg = this.size / (SHARK_SPINE - 1);
    this.xs[0] = this.x;
    this.ys[0] = this.y;
    for (let i = 1; i < SHARK_SPINE; i++) {
      const dx = this.xs[i] - this.xs[i - 1];
      const dy = this.ys[i] - this.ys[i - 1];
      const d = Math.hypot(dx, dy) || 1;
      this.xs[i] = this.xs[i - 1] + (dx / d) * seg;
      this.ys[i] = this.ys[i - 1] + (dy / d) * seg;
    }
  }

  draw(ctx: CanvasRenderingContext2D, w: World) {
    const L = this.size;
    const N = SHARK_SPINE;
    const { accent, gray, fg } = w.pal;
    const amp = L * 0.042 * clamp(this.speed / 40, 0.45, 1.55);

    // Spine undulation: head remains stable while amplitude increases toward the caudal fin
    const rx: number[] = [];
    const ry: number[] = [];
    const tx: number[] = [];
    const ty: number[] = [];
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1);
      const b = Math.min(N - 1, i + 1);
      let dx = this.xs[a] - this.xs[b];
      let dy = this.ys[a] - this.ys[b];
      const d = Math.hypot(dx, dy) || 1;
      dx /= d;
      dy /= d;
      tx.push(dx);
      ty.push(dy);
      const wave = Math.sin(this.phase - i * 0.46) * amp * (0.08 + Math.pow(i / N, 1.8) * 1.95);
      rx.push(this.xs[i] - dy * wave);
      ry.push(this.ys[i] + dx * wave);
    }

    // Fin array: [ax, ay, bx, by, radius, type (0=leading edge, 1=cartilage ray, 2=blacktip)]
    const fins: [number, number, number, number, number, number][] = [];
    const beat = Math.sin(this.phase * 0.55);

    // Pectoral fins: broad, falcate fins with fanned internal rays
    for (const sg of [1, -1]) {
      const node = 10; // pectoral girdle ~ 0.30 L
      const s = node / (N - 1);
      const nx = -ty[node] * sg;
      const ny = tx[node] * sg;
      const hw = sharkHalfWidth(s) * L * 0.88;
      const rootX = rx[node] + nx * hw;
      const rootY = ry[node] + ny * hw;

      // Leading edge ray with black tip
      const leadReach = 0.22 * L * (1 + beat * 0.06);
      const leadSweep = 0.17 * L;
      const tipX = rootX + nx * leadReach - tx[node] * leadSweep;
      const tipY = rootY + ny * leadReach - ty[node] * leadSweep;
      fins.push([rootX, rootY, tipX, tipY, Math.max(3.2, L * 0.022), 0]);
      // Blacktip apex
      fins.push([tipX, tipY, tipX - tx[node] * L * 0.03, tipY - ty[node] * L * 0.03, Math.max(2.5, L * 0.018), 2]);

      // 4 internal fin rays (ceratotrichia) fanning toward the trailing edge
      for (const [rFrac, sFrac] of [
        [0.85, 0.75],
        [0.68, 0.55],
        [0.5, 0.35],
        [0.32, 0.18],
      ]) {
        const mx = rootX + nx * (leadReach * rFrac) - tx[node] * (leadSweep + (1 - rFrac) * L * 0.1);
        const my = rootY + ny * (leadReach * rFrac) - ty[node] * (leadSweep + (1 - rFrac) * L * 0.1);
        fins.push([rootX, rootY, mx, my, Math.max(2.0, L * 0.014), 1]);
      }

      // Pelvic fins at node ~21 (~0.62 L)
      const pNode = 21;
      const pNx = -ty[pNode] * sg;
      const pNy = tx[pNode] * sg;
      const pHw = sharkHalfWidth(pNode / (N - 1)) * L * 0.85;
      const pRootX = rx[pNode] + pNx * pHw;
      const pRootY = ry[pNode] + pNy * pHw;
      const pTipX = pRootX + pNx * L * 0.08 - tx[pNode] * L * 0.09;
      const pTipY = pRootY + pNy * L * 0.08 - ty[pNode] * L * 0.09;
      fins.push([pRootX, pRootY, pTipX, pTipY, Math.max(2.2, L * 0.015), 0]);
      // Pelvic claspers
      fins.push([pTipX, pTipY, pTipX - tx[pNode] * L * 0.04, pTipY - ty[pNode] * L * 0.04, Math.max(1.8, L * 0.012), 1]);
    }

    // Heterocercal Caudal Fin (Tail):
    // Epicercal (upper) lobe: long, swept back at ~36° with subterminal notch & black tip
    // Hypocercal (lower) lobe: stout, swept back at ~-35°
    const tl = N - 1;
    let bx = rx[tl] - rx[tl - 3];
    let by = ry[tl] - ry[tl - 3];
    const bd = Math.hypot(bx, by) || 1;
    bx /= bd;
    by /= bd;
    const sway = Math.sin(this.phase - N * 0.46) * 0.28;

    const addTailLobe = (ang: number, len: number, isAccent: number, isTip: boolean) => {
      const c = Math.cos(ang + sway);
      const s = Math.sin(ang + sway);
      const dx = bx * c - by * s;
      const dy = bx * s + by * c;
      const mx = rx[tl] + dx * len * 0.52 * L;
      const my = ry[tl] + dy * len * 0.52 * L;
      const ex = rx[tl] + dx * len * L;
      const ey = ry[tl] + dy * len * L;
      fins.push([rx[tl], ry[tl], mx, my, Math.max(2.8, L * 0.018), isAccent]);
      fins.push([mx, my, ex, ey, Math.max(2.2, L * 0.014), isTip ? 2 : isAccent]);
    };

    // Upper caudal lobe fan with subterminal notch
    addTailLobe(0.68, 0.24, 0, true); // leading edge with black tip
    addTailLobe(0.58, 0.21, 1, false);
    addTailLobe(0.48, 0.18, 1, false);
    addTailLobe(0.36, 0.15, 1, false);
    addTailLobe(0.24, 0.12, 1, false);

    // Lower caudal lobe fan
    addTailLobe(-0.55, 0.15, 0, true); // ventral leading edge
    addTailLobe(-0.42, 0.13, 1, false);
    addTailLobe(-0.28, 0.1, 1, false);

    // Cranial sensory organs:
    // Rostral ampullae of Lorenzini (electro-receptors)
    const ampullae: [number, number][] = [-1, 1].flatMap((sg) => [
      [rx[0] + tx[0] * L * 0.016 + -ty[0] * sg * L * 0.012, ry[0] + ty[0] * L * 0.016 + tx[0] * sg * L * 0.012],
      [rx[1] + tx[1] * L * 0.012 + -ty[1] * sg * L * 0.022, ry[1] + ty[1] * L * 0.012 + tx[1] * sg * L * 0.022],
    ]);

    // Nostrils (nares)
    const nostrils: [number, number][] = [-1, 1].map((sg) => [
      rx[1] + -ty[1] * sg * L * 0.028 + tx[1] * L * 0.02,
      ry[1] + tx[1] * sg * L * 0.028 + ty[1] * L * 0.02,
    ]);

    // Eyes with dark orbital ring and glowing slit pupil
    const eyeNode = 4; // ~0.12 L
    const eyes: [number, number][] = [-1, 1].map((sg) => [
      rx[eyeNode] + -ty[eyeNode] * sg * sharkHalfWidth(eyeNode / (N - 1)) * L * 0.74,
      ry[eyeNode] + tx[eyeNode] * sg * sharkHalfWidth(eyeNode / (N - 1)) * L * 0.74,
    ]);

    // Bounding box in cells
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    const grow = (x: number, y: number) => {
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    };
    for (let i = 0; i < N; i++) grow(rx[i], ry[i]);
    for (const f of fins) {
      grow(f[0], f[1]);
      grow(f[2], f[3]);
    }
    const pad = L * 0.12 + CW * 2;
    const c0 = Math.max(0, Math.floor((minX - pad) / CW));
    const c1 = Math.floor((maxX + pad) / CW);
    const r0 = Math.max(0, Math.floor((minY - pad) / CH));
    const r1 = Math.floor((maxY + pad) / CH);

    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const cx = (col + 0.5) * CW;
        const cy = (row + 0.5) * CH;

        // 1. Eyes: pupil '@' inside dark orbital brow 'O'
        let done = false;
        for (const [ex, ey] of eyes) {
          const d = Math.hypot(cx - ex, cy - ey);
          if (d < CW * 0.65) {
            paint(ctx, col, row, fg, 0.9, "@", accent, 0.95);
            done = true;
            break;
          }
          if (d < CW * 1.35) {
            paint(ctx, col, row, fg, 0.45, "O", fg, 0.85);
            done = true;
            break;
          }
        }
        if (done) continue;

        // 2. Nostrils (nares)
        for (const [nx, ny] of nostrils) {
          if (Math.hypot(cx - nx, cy - ny) < CW * 0.65) {
            paint(ctx, col, row, fg, 0.6, "'", fg, 0.95);
            done = true;
            break;
          }
        }
        if (done) continue;

        // 3. Ampullae of Lorenzini (snout sensory pores)
        for (const [ax, ay] of ampullae) {
          if (Math.hypot(cx - ax, cy - ay) < CW * 0.7) {
            paint(ctx, col, row, gray, 0.35, ".", accent, 0.8);
            done = true;
            break;
          }
        }
        if (done) continue;

        // 4. Body geometry: find nearest spine segment
        let bestR = Infinity;
        let bestS = 0;
        let across = 0;
        for (let i = 0; i < N - 1; i++) {
          const d = segDist(cx, cy, rx[i], ry[i], rx[i + 1], ry[i + 1]);
          const s = (i + segT) / (N - 1);
          const ratio = d / (sharkHalfWidth(s) * L);
          if (ratio < bestR) {
            bestR = ratio;
            bestS = s;
            const cross = (cx - rx[i]) * (ry[i + 1] - ry[i]) - (cy - ry[i]) * (rx[i + 1] - rx[i]);
            across = cross > 0 ? ratio : -ratio;
          }
        }

        if (bestR < 1 - 0.08 * hash(col, row, this.seed)) {
          const ab = Math.abs(across);
          // Countershading: deep charcoal dorsal shading transitioning to pale ventral belly
          const shade = 1 - bestR * bestR * 0.75;
          let tile: Rgb = gray;
          let tileA = 0.32 + 0.45 * shade;
          let glyph = pickGlyph(shade, col, row, this.seed);
          let ink: Rgb = fg;
          let inkA = 0.5;

          // A. Countershaded belly (white underside showing along flanks)
          if (ab > 0.82) {
            tileA = 0.12 + 0.12 * hash(col, row, this.seed + 3);
            glyph = hash(col, row, this.seed + 5) > 0.5 ? ":" : ".";
            inkA = 0.4;
          }
          // B. 1st Dorsal Fin: tall triangular blade with apex and free trailing rear tip
          else if (bestS > 0.34 && bestS < 0.49 && ab < 0.32 * (1 - (bestS - 0.34) * 1.3)) {
            tile = accent;
            tileA = 0.65 - (bestS - 0.34) * 0.8;
            if (bestS > 0.44) {
              glyph = ">"; // trailing rear tip notch
              inkA = 0.95;
            } else if (bestS < 0.38) {
              glyph = "^"; // sharp leading apex
              inkA = 0.9;
            } else {
              glyph = "A";
              inkA = 0.85;
            }
          }
          // C. 2nd Dorsal Fin
          else if (bestS > 0.68 && bestS < 0.75 && ab < 0.28) {
            tile = accent;
            tileA = 0.48;
            glyph = "^";
            inkA = 0.8;
          }
          // D. Anal Fin
          else if (bestS > 0.76 && bestS < 0.81 && ab < 0.25) {
            tile = accent;
            tileA = 0.35;
            glyph = "v";
            inkA = 0.7;
          }
          // E. Five distinct Gill Slits along the neck flank
          else if (bestS > 0.19 && bestS < 0.3 && ab > 0.42 && ab < 0.88 && ((bestS - 0.19) / 0.022) % 1 < 0.42) {
            tile = fg;
            tileA = 0.42;
            glyph = across > 0 ? ")" : "(";
            ink = accent;
            inkA = 0.95;
          }
          // F. Lateral Line (linea lateralis) sensory canal
          else if (bestS > 0.14 && bestS < 0.82 && Math.abs(ab - 0.56) < 0.06) {
            glyph = "-";
            tileA *= 0.65;
            ink = accent;
            inkA = 0.85;
          }
          // G. Caudal Keels: lateral horizontal stabilizers on the peduncle
          else if (bestS > 0.86 && bestS < 0.95 && ab > 0.35 && ab < 0.9) {
            glyph = "=";
            tile = accent;
            tileA = 0.45;
            inkA = 0.75;
          }
          // H. Midline dorsal ridge
          else if (ab < 0.09 && bestS > 0.04 && bestS < 0.94) {
            glyph = "|";
            inkA = 0.65;
          }
          // I. Subterminal mouth & serrated teeth
          else if (bestS > 0.08 && bestS < 0.16 && ab > 0.22 && ab < 0.62) {
            glyph = hash(col, row, this.seed + 2) > 0.5 ? "^" : "v";
            ink = fg;
            inkA = 0.85;
          }
          // J. Placoid scales (dermal denticles)
          else if (hash(col, row, this.seed + 7) > 0.68) {
            glyph = hash(col, row, this.seed + 8) > 0.5 ? "v" : "'";
            inkA = 0.55;
          }

          paint(ctx, col, row, tile, tileA, glyph, ink, inkA);
          continue;
        }

        // 5. Fin rays & blacktip markings
        for (const f of fins) {
          if (segDist(cx, cy, f[0], f[1], f[2], f[3]) < f[4]) {
            const isTip = f[5] === 2;
            const isRay = f[5] === 1;
            const finTile = isTip ? fg : isRay ? accent : gray;
            const finTileA = isTip ? 0.7 : isRay ? 0.35 : 0.25;
            const finGlyph = isTip ? "#" : lineGlyph(f[2] - f[0], f[3] - f[1]);
            const finInk = isTip ? accent : fg;
            paint(ctx, col, row, finTile, finTileA, finGlyph, finInk, 0.75);
            break;
          }
        }
      }
    }
  }
}

/* ───────────────────────────────────── Fish ───────────────────────────────────── */

class Fish extends Agent {
  private phase = rand(0, 6);
  private seed = Math.floor(rand(1, 999));
  private variant = Math.random() < 0.5 ? 0 : 1;
  private bubbleTimer = 0;

  update(w: World, dt: number) {
    const s = this.steer(w, dt, { turn: 3.5, fleeR: 110, foodR: 320, wander: 6.5 });
    let goal = s.fleeing ? 130 : 34;
    let rate = s.fleeing ? 18 : 7;
    if (s.target && s.dist < 16) {
      goal = 8;
      rate = 10; // nibbling motion
      s.target.nectar -= dt;
    }
    this.advance(dt, goal, w);
    const reg = w.regions[this.region];
    const inset = this.size * 0.7;
    if (reg.x1 - reg.x0 > inset * 2) this.x = clamp(this.x, reg.x0 + inset, reg.x1 - inset);
    this.phase += dt * rate;

    // Emitting micro-bubbles when swimming or excited
    this.bubbleTimer += dt;
    if (this.bubbleTimer > (s.fleeing ? 0.15 : 0.45) && w.bubbles.length < 50) {
      this.bubbleTimer = 0;
      w.bubbles.push({
        x: this.x - Math.cos(this.heading) * this.size * 0.4 + (Math.random() - 0.5) * 4,
        y: this.y - Math.sin(this.heading) * this.size * 0.4 + (Math.random() - 0.5) * 4,
        vx: (Math.random() - 0.5) * 5,
        vy: -rand(6, 18),
        age: 0,
        maxAge: rand(0.7, 1.4),
        glyph: ".",
      });
    }
  }

  draw(ctx: CanvasRenderingContext2D, w: World) {
    const S = this.size;
    const { accent, gray, fg } = w.pal;
    const cos = Math.cos(this.heading);
    const sin = Math.sin(this.heading);
    const extent = S * 0.9;
    const c0 = Math.max(0, Math.floor((this.x - extent) / CW));
    const c1 = Math.floor((this.x + extent) / CW);
    const r0 = Math.max(0, Math.floor((this.y - extent) / CH));
    const r1 = Math.floor((this.y + extent) / CH);
    const eyeV = S * 0.08;

    for (let row = r0; row <= r1; row++) {
      for (let col = c0; col <= c1; col++) {
        const dx = (col + 0.5) * CW - this.x;
        const dy = (row + 0.5) * CH - this.y;
        const u = dx * cos + dy * sin; // longitudinal axis (+ forward)
        const v = -dx * sin + dy * cos; // lateral axis
        const a = u / S;

        // Tail harmonic wave
        const vv = v - Math.sin(this.phase - a * 6.2) * S * 0.07 * (1 - smoothstep(-0.55, 0.12, a));
        const av = Math.abs(vv);

        // 1. Eye: bright golden iris with dark pupil
        const ed = Math.hypot(u - S * 0.32, av - eyeV);
        if (ed < CW * 0.55) {
          paint(ctx, col, row, fg, 0.9, "@", accent, 0.95);
          continue;
        }
        if (ed < CW * 1.1) {
          paint(ctx, col, row, accent, 0.45, "o", fg, 0.85);
          continue;
        }

        // 2. Operculum (curved gill cover plate)
        if (a > 0.18 && a < 0.24 && av > CW * 0.4 && av < S * 0.15) {
          paint(ctx, col, row, gray, 0.3, ")", accent, 0.9);
          continue;
        }

        // 3. Pectoral fins fanning outward behind gills
        const pa = a - 0.1;
        if (pa < 0 && pa > -0.22 && av > S * 0.12 && av < S * (0.16 + 0.14 * (-pa / 0.22))) {
          paint(ctx, col, row, accent, 0.32, lineGlyph(-1, vv > 0 ? 1 : -1), fg, 0.7);
          continue;
        }

        // 4. Spiny Dorsal fin ridge
        if (a > -0.25 && a < 0.1 && av < S * 0.04) {
          paint(ctx, col, row, accent, 0.5, a > -0.05 ? "^" : "/", fg, 0.8);
          continue;
        }

        // 5. Anal fin (ventral rear)
        if (a > -0.45 && a < -0.28 && av < S * 0.035) {
          paint(ctx, col, row, accent, 0.35, "v", fg, 0.75);
          continue;
        }

        // 6. Main body: streamlined fusiform profile
        const t = 1 - 2 * a * (2 * a);
        if (a > -0.46 && a < 0.52 && t > 0) {
          const hw = S * 0.21 * Math.pow(t, 0.68) * (0.5 + 0.5 * smoothstep(-0.46, 0.0, a));
          if (av < hw) {
            const shade = 1 - (av / hw) * (av / hw) * 0.75;
            // Variant 0: disruptive coral reef stripes; Variant 1: silver lateral line
            const stripe =
              this.variant === 0
                ? Math.floor((a + 1) * 8.5) % 2 === 0
                : Math.abs(av - hw * 0.5) < hw * 0.18;
            const tile = stripe ? accent : gray;
            const tileA = (stripe ? 0.55 : 0.3) + 0.2 * shade;
            let glyph = av > hw * 0.82 ? "." : pickGlyph(shade, col, row, this.seed);
            let inkA = 0.55;

            // Mouth
            if (a > 0.46 && av < hw * 0.5) {
              glyph = "-";
              inkA = 0.95;
            }
            // Scales
            else if (a > -0.32 && a < 0.18 && av < hw * 0.85 && (col + row) % 2 === 0) {
              glyph = "c";
              inkA = 0.6;
            }

            paint(ctx, col, row, tile, tileA, glyph, fg, inkA);
            continue;
          }
        }

        // 7. Homocercal Forked Tail Fin (upper and lower lobes)
        if (a <= -0.4 && a > -0.78) {
          const k = (-0.4 - a) / 0.38;
          const fw = S * (0.03 + 0.22 * k);
          if (av < fw && av > fw * 0.12 * (1 - k)) {
            const isUpper = vv > 0;
            paint(ctx, col, row, accent, 0.38, lineGlyph(-1, isUpper ? 1 : -1), fg, 0.75);
          }
        }
      }
    }
  }
}

interface Creature {
  update(w: World, dt: number): void;
  draw(ctx: CanvasRenderingContext2D, w: World): void;
}

/* ───────────────────────────────────── Engine ───────────────────────────────────── */

function createCreature(type: CreatureType, x: number, y: number, regionIndex: number, L: number): Creature {
  switch (type) {
    case "gecko":
      return new Gecko(x, y, regionIndex, clamp(L * 1.2, 70, 150));
    case "butterfly":
      return new Butterfly(x, y, regionIndex, clamp(L * 0.9, 54, 110));
    case "shark":
      return new Shark(x, y, regionIndex, clamp(L * 1.8, 110, 200));
    case "fish":
      return new Fish(x, y, regionIndex, clamp(L * 0.55, 36, 68));
  }
}

function setup(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  reduced: boolean,
  config: GutterCreatureConfig = CREATURE_CONFIG
) {
  const w: World = {
    vw: 0,
    vh: 0,
    regions: [],
    pointer: { x: -999, y: -999, on: false },
    food: [],
    ripples: [],
    bubbles: [],
    time: 0,
    pal: readPalette(),
  };
  const creatures: Creature[] = [];
  let raf = 0;
  let last = 0;
  let acc = 0;
  let disposed = false;

  const active = () => w.regions.length === 2;

  const spawn = () => {
    creatures.length = 0;
    if (!active()) return;

    const placeInRegion = (regIdx: number) => {
      const reg = w.regions[regIdx];
      const L = clamp((reg.x1 - reg.x0) * 0.55, 60, 125);
      const x = rand(reg.x0 + 20, reg.x1 - 20);
      const y = rand(w.vh * 0.15, w.vh * 0.85);
      return { x, y, L };
    };

    // Pilihan 1: Satu jenis hewan saja dengan jumlah tertentu (didistribusikan antar gutter kiri & kanan)
    if (config.type && typeof config.count === "number" && config.count > 0) {
      for (let k = 0; k < config.count; k++) {
        const regIdx = k % w.regions.length;
        const { x, y, L } = placeInRegion(regIdx);
        creatures.push(createCreature(config.type, x, y, regIdx, L));
      }
      return;
    }

    // Pilihan 2: Kombinasi spesifik jumlah tiap hewan
    if (config.counts) {
      let regIdx = 0;
      (Object.entries(config.counts) as [CreatureType, number][]).forEach(([type, count]) => {
        for (let k = 0; k < count; k++) {
          const targetReg = (regIdx++) % w.regions.length;
          const { x, y, L } = placeInRegion(targetReg);
          creatures.push(createCreature(type, x, y, targetReg, L));
        }
      });
      if (creatures.length > 0) return;
    }

    // Pilihan 3: Preset bawaan ("land" = gecko + butterfly, "sea" = shark + fish)
    const preset = config.preset ?? "land";
    w.regions.forEach((reg, i) => {
      const L = clamp((reg.x1 - reg.x0) * 0.55, 60, 125);
      const place = () => [rand(reg.x0 + 20, reg.x1 - 20), rand(w.vh * 0.15, w.vh * 0.85)];
      if (preset === "sea") {
        const [sx, sy] = place();
        creatures.push(new Shark(sx, sy, i, clamp(L * 1.8, 110, 200)));
        for (let k = 0; k < 3; k++) {
          const [fx, fy] = place();
          creatures.push(new Fish(fx, fy, i, clamp(L * 0.55, 36, 68)));
        }
      } else {
        const [gx, gy] = place();
        creatures.push(new Gecko(gx, gy, i, clamp(L * 1.2, 70, 150)));
        for (let k = 0; k < 2; k++) {
          const [bx, by] = place();
          creatures.push(new Butterfly(bx, by, i, clamp(L * 0.9, 54, 110)));
        }
      }
    });
  };

  const resize = () => {
    w.vw = window.innerWidth;
    w.vh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w.vw * dpr);
    canvas.height = Math.round(w.vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gutter = (w.vw - FRAME_W) / 2 - 8;
    w.regions = w.vw >= MIN_VW && gutter > 60 ? [{ x0: 10, x1: gutter }, { x0: w.vw - gutter, x1: w.vw - 10 }] : [];
    spawn();
    w.food = [];
    w.ripples = [];
    w.bubbles = [];

    const mono = getComputedStyle(document.body).getPropertyValue("--font-jetbrains-mono").trim();
    ctx.font = `7px ${mono ? mono + ", " : ""}ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    render();
  };

  const render = () => {
    ctx.clearRect(0, 0, w.vw, w.vh);
    if (!active()) return;

    // Ripples: dotted rings drawn with direction glyphs.
    for (const r of w.ripples) {
      const t = r.age / 1.4;
      const radius = 8 + t * 62;
      const alpha = (1 - t) * 0.55;
      const c0 = Math.max(0, Math.floor((r.x - radius - CW * 2) / CW));
      const c1 = Math.floor((r.x + radius + CW * 2) / CW);
      const r0 = Math.max(0, Math.floor((r.y - radius - CH * 2) / CH));
      const r1 = Math.floor((r.y + radius + CH * 2) / CH);
      for (let row = r0; row <= r1; row++) {
        for (let col = c0; col <= c1; col++) {
          const dx = (col + 0.5) * CW - r.x;
          const dy = (row + 0.5) * CH - r.y;
          const d = Math.hypot(dx, dy);
          if (Math.abs(d - radius) < CW * 0.9 && hash(col, row, 7) > 0.2) {
            paint(ctx, col, row, w.pal.gray, 0.0, lineGlyph(-dy, dx), w.pal.gray, alpha);
          }
        }
      }
    }

    // Bubbles
    for (const b of w.bubbles) {
      const t = b.age / b.maxAge;
      const alpha = (1 - t) * 0.55;
      const col = Math.floor(b.x / CW);
      const row = Math.floor(b.y / CH);
      paint(ctx, col, row, w.pal.gray, 0.0, b.glyph, w.pal.accent, alpha);
    }

    for (const f of w.food) {
      const pulse = 0.6 + 0.4 * Math.sin(w.time * 5 + f.x);
      paint(ctx, Math.floor(f.x / CW), Math.floor(f.y / CH), w.pal.accent, 0.35 * pulse + 0.25, "*", w.pal.fg, 0.85);
    }

    for (const c of creatures) c.draw(ctx, w);
  };

  const step = (dt: number) => {
    w.time += dt;
    for (const c of creatures) c.update(w, dt);
    for (const f of w.food) f.life -= dt;
    w.food = w.food.filter((f) => f.life > 0 && f.nectar > 0);
    for (const r of w.ripples) r.age += dt;
    w.ripples = w.ripples.filter((r) => r.age < 1.4);
    for (const b of w.bubbles) {
      b.age += dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    }
    w.bubbles = w.bubbles.filter((b) => b.age < b.maxAge);
  };

  const loop = (now: number) => {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    if (document.hidden || !active()) {
      last = now;
      return;
    }
    acc += now - last;
    last = now;
    if (acc < FRAME_MS) return;
    const dt = Math.min(acc / 1000, 0.05);
    acc = 0;
    step(dt);
    render();
  };

  const inGutter = (x: number) => w.regions.some((r) => x >= r.x0 - 10 && x <= r.x1 + 10);

  const onMove = (e: PointerEvent) => {
    w.pointer.x = e.clientX;
    w.pointer.y = e.clientY;
    w.pointer.on = inGutter(e.clientX);
  };
  const onLeave = () => {
    w.pointer.on = false;
  };
  const onClick = (e: MouseEvent) => {
    if (!active() || !inGutter(e.clientX)) return;
    if (e.target instanceof Element && e.target.closest(INTERACTIVE)) return;
    w.food.push({ x: e.clientX, y: e.clientY, life: 30, nectar: 1.8 });
    if (w.food.length > 6) w.food.shift();
    w.ripples.push({ x: e.clientX, y: e.clientY, age: 0 });

    // Spawn burst of water bubbles at click position
    for (let k = 0; k < 5; k++) {
      w.bubbles.push({
        x: e.clientX + rand(-8, 8),
        y: e.clientY + rand(-8, 8),
        vx: rand(-10, 10),
        vy: -rand(15, 35),
        age: 0,
        maxAge: rand(1.0, 2.2),
        glyph: Math.random() < 0.4 ? "o" : Math.random() < 0.7 ? "°" : ".",
      });
    }
  };

  const themeObserver = new MutationObserver(() => {
    w.pal = readPalette();
    if (reduced) render();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  window.addEventListener("resize", resize);
  resize();

  if (!reduced) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("click", onClick);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    themeObserver.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("click", onClick);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("blur", onLeave);
  };
}

export interface GutterCreaturesProps extends GutterCreatureConfig {
  config?: GutterCreatureConfig;
}

export function GutterCreatures({ config, type, count, counts, preset }: GutterCreaturesProps = {}) {
  const ref = useRef<HTMLCanvasElement>(null);

  const effectiveConfig: GutterCreatureConfig = {
    ...CREATURE_CONFIG,
    ...(config ?? {}),
    ...(type !== undefined ? { type } : {}),
    ...(count !== undefined ? { count } : {}),
    ...(counts !== undefined ? { counts } : {}),
    ...(preset !== undefined ? { preset } : {}),
  };

  const configKey = JSON.stringify(effectiveConfig);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return setup(canvas, ctx, reduced, effectiveConfig);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [configKey]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden h-full w-full min-[1260px]:block"
    />
  );
}
