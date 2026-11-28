"use client";

import { motion } from "framer-motion";
import { iso, pts } from "@/lib/utils";

const S = 100; // grid spacing (px per unit)
const OX = 400;
const OY = 470;
const H = 0.9; // storey height (units)
const BAYS_X = 3;
const BAYS_Y = 2;
const LEVELS = 5;

const p = (x: number, y: number, z: number) => iso(x, y, z, S, OX, OY);
const line = (a: [number, number, number], b: [number, number, number]) => pts([p(...a), p(...b)]);

type Seg = { d: string; kind: "grid" | "column" | "slab" | "beam" | "brace" };

function buildStructure(): Seg[] {
  const segs: Seg[] = [];
  // ground grid extended beyond footprint
  for (let x = -0.6; x <= BAYS_X + 0.6; x += 0.5)
    segs.push({ d: line([x, -0.6, 0], [x, BAYS_Y + 0.6, 0]), kind: "grid" });
  for (let y = -0.6; y <= BAYS_Y + 0.6; y += 0.5)
    segs.push({ d: line([-0.6, y, 0], [BAYS_X + 0.6, y, 0]), kind: "grid" });

  for (let x = 0; x <= BAYS_X; x++)
    for (let y = 0; y <= BAYS_Y; y++) segs.push({ d: line([x, y, 0], [x, y, LEVELS * H]), kind: "column" });

  for (let l = 1; l <= LEVELS; l++) {
    const z = l * H;
    segs.push({
      d: pts([p(0, 0, z), p(BAYS_X, 0, z), p(BAYS_X, BAYS_Y, z), p(0, BAYS_Y, z), p(0, 0, z)]),
      kind: "slab",
    });
    for (let x = 1; x < BAYS_X; x++) segs.push({ d: line([x, 0, z], [x, BAYS_Y, z]), kind: "beam" });
    for (let y = 1; y < BAYS_Y; y++) segs.push({ d: line([0, y, z], [BAYS_X, y, z]), kind: "beam" });
  }
  // cross bracing on the front-right face (y = BAYS_Y)
  for (let l = 0; l < LEVELS; l += 2) {
    segs.push({ d: line([1, BAYS_Y, l * H], [2, BAYS_Y, (l + 1) * H]), kind: "brace" });
    segs.push({ d: line([2, BAYS_Y, l * H], [1, BAYS_Y, (l + 1) * H]), kind: "brace" });
  }
  return segs;
}

const structure = buildStructure();

// Process piping (supply + return) routed into the building and up a riser
const pipeSupply = pts([
  p(BAYS_X + 1.6, 0.6, 0.35),
  p(BAYS_X + 0.4, 0.6, 0.35),
  p(BAYS_X - 0.4, 0.6, 0.35),
  p(BAYS_X - 0.4, 0.6, 2.35),
  p(1.0, 0.6, 2.35),
  p(1.0, 1.5, 2.35),
  p(1.0, 1.5, 3.25),
  p(0.3, 1.5, 3.25),
]);
const pipeReturn = pts([
  p(BAYS_X + 1.6, 0.9, 0.55),
  p(BAYS_X - 0.7, 0.9, 0.55),
  p(BAYS_X - 0.7, 0.9, 2.2),
  p(1.5, 0.9, 2.2),
  p(1.5, 1.8, 2.2),
]);
const duct = pts([p(-0.8, 1.2, 3.05), p(2.6, 1.2, 3.05), p(2.6, 1.2, 4.0), p(2.6, -0.2, 4.0)]);

const clash = p(1.0, 1.2, 3.05);
const tagRiser = p(BAYS_X - 0.4, 0.6, 1.4);
const tagTop = p(0, 0, LEVELS * H);
const tagGrid = p(BAYS_X, BAYS_Y, 0);

const style: Record<Seg["kind"], { stroke: string; width: number; dash?: string }> = {
  grid: { stroke: "rgb(43 212 255 / 0.14)", width: 0.6 },
  column: { stroke: "rgb(207 215 227 / 0.55)", width: 1 },
  slab: { stroke: "rgb(207 215 227 / 0.4)", width: 1 },
  beam: { stroke: "rgb(207 215 227 / 0.2)", width: 0.7 },
  brace: { stroke: "rgb(61 123 255 / 0.6)", width: 0.8 },
};

function Tag({
  at,
  dx,
  dy,
  label,
  sub,
  delay,
  align = "start",
}: {
  at: [number, number];
  dx: number;
  dy: number;
  label: string;
  sub?: string;
  delay: number;
  align?: "start" | "end";
}) {
  const [x, y] = at;
  const tx = x + dx;
  const ty = y + dy;
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay, duration: 0.6 }}>
      <circle cx={x} cy={y} r={2.5} fill="#2bd4ff" />
      <path d={`M${x} ${y} L${tx} ${ty} L${tx + (align === "start" ? 14 : -14)} ${ty}`} stroke="rgb(43 212 255 / 0.6)" fill="none" strokeWidth={0.8} />
      <text
        x={tx + (align === "start" ? 18 : -18)}
        y={ty + 3.5}
        textAnchor={align}
        className="fill-white font-mono"
        style={{ fontSize: 10.5, letterSpacing: "0.08em" }}
      >
        {label}
      </text>
      {sub && (
        <text
          x={tx + (align === "start" ? 18 : -18)}
          y={ty + 17}
          textAnchor={align}
          className="fill-mist-400 font-mono"
          style={{ fontSize: 9, letterSpacing: "0.08em" }}
        >
          {sub}
        </text>
      )}
    </motion.g>
  );
}

/** Animated isometric BIM wireframe: structure → MEP → coordination tags. Decorative. */
export function HeroWireframe() {
  return (
    <svg viewBox="0 0 800 740" className="h-full w-full" role="img" aria-label="Animated isometric BIM wireframe of a building with structural frame and coordinated piping">
      <defs>
        <linearGradient id="pipeGrad" x1="0" x2="1">
          <stop offset="0" stopColor="#2bd4ff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#2bd4ff" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {structure.map((s, i) => (
        <motion.path
          key={i}
          d={s.d}
          fill="none"
          stroke={style[s.kind].stroke}
          strokeWidth={style[s.kind].width}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: s.kind === "grid" ? 1.2 : 1.1,
            delay: s.kind === "grid" ? i * 0.012 : 0.4 + (i % 40) * 0.025,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* MEP systems */}
      {[
        { d: pipeSupply, color: "#2bd4ff", w: 3, delay: 1.7 },
        { d: pipeReturn, color: "#3d7bff", w: 2.4, delay: 1.9 },
        { d: duct, color: "rgb(207 215 227 / 0.9)", w: 5, delay: 2.1, ductish: true },
      ].map((m, i) => (
        <g key={i}>
          <motion.path
            d={m.d}
            fill="none"
            stroke={m.color}
            strokeWidth={m.w}
            strokeLinejoin="round"
            strokeOpacity={m.ductish ? 0.25 : 0.9}
            filter={m.ductish ? undefined : "url(#glow)"}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: m.delay, ease: "easeInOut" }}
          />
          {!m.ductish && (
            <motion.path
              d={m.d}
              fill="none"
              stroke="#fff"
              strokeWidth={1}
              strokeDasharray="4 16"
              className="animate-flow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: m.delay + 1.6 }}
            />
          )}
        </g>
      ))}

      {/* Clash marker — resolved */}
      <motion.g initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 3.4, duration: 0.5 }} style={{ transformOrigin: `${clash[0]}px ${clash[1]}px` }}>
        <circle cx={clash[0]} cy={clash[1]} r={14} fill="none" stroke="#ff6b4a" strokeWidth={1} className="animate-pulse-soft" style={{ transformOrigin: `${clash[0]}px ${clash[1]}px` }} />
        <circle cx={clash[0]} cy={clash[1]} r={4} fill="#ff6b4a" />
      </motion.g>

      <Tag at={clash} dx={-70} dy={-60} label="CLASH 014 · RESOLVED" sub="TOL 50 mm · NWD" delay={3.6} align="end" />
      <Tag at={tagRiser} dx={90} dy={-30} label="PCW-S Ø150" sub="ASME B31.3" delay={3.0} />
      <Tag at={tagTop} dx={-40} dy={-30} label="EL +18.000" sub="LEVEL 05" delay={2.6} align="end" />
      <Tag at={tagGrid} dx={60} dy={30} label="GRID C-3" sub="STRUCT / STEEL" delay={2.8} />
    </svg>
  );
}
