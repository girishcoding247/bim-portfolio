import type { ProjectArt as ArtKind } from "@/content/projects";
import { iso, pts } from "@/lib/utils";

/**
 * Schematic SVG illustrations used until real project imagery is supplied.
 * Pure SVG + CSS (server component), so they cost nothing at runtime.
 */
const S = 50;
const OX = 270;
const OY = 140;
const P = (x: number, y: number, z: number) => iso(x, y, z, S, OX, OY);
const path = (...list: [number, number, number][]) => pts(list.map((c) => P(...c)));

const C = {
  line: "rgb(207 215 227 / 0.28)",
  faint: "rgb(43 212 255 / 0.12)",
  cyan: "#2bd4ff",
  blue: "#3d7bff",
  clash: "#ff6b4a",
};

function Floor({ w = 6, d = 4 }: { w?: number; d?: number }) {
  const lines: string[] = [];
  for (let x = 0; x <= w; x++) lines.push(path([x, 0, 0], [x, d, 0]));
  for (let y = 0; y <= d; y++) lines.push(path([0, y, 0], [w, y, 0]));
  return (
    <g stroke={C.faint} strokeWidth={0.7}>
      {lines.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  );
}

function Box({ x, y, z, w, d, h, stroke = C.line }: { x: number; y: number; z: number; w: number; d: number; h: number; stroke?: string }) {
  const top = path([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h], [x, y, z + h]);
  const front = path([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h], [x + w, y, z]);
  const side = path([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h], [x, y + d, z]);
  return (
    <g fill="rgb(43 212 255 / 0.03)" stroke={stroke} strokeWidth={0.9}>
      <path d={top} />
      <path d={front} />
      <path d={side} />
    </g>
  );
}

function Pipe({ d, color = C.cyan, w = 2.4, flow = true }: { d: string; color?: string; w?: number; flow?: boolean }) {
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" strokeOpacity={0.9} />
      {flow && <path d={d} fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={0.8} strokeDasharray="3 14" className="animate-flow" />}
    </g>
  );
}

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text x={x} y={y} className="font-mono" fill="rgb(169 181 199 / 0.9)" style={{ fontSize: 9, letterSpacing: "0.12em" }}>
      {text}
    </text>
  );
}

const scenes: Record<ArtKind, () => React.ReactNode> = {
  pcw: () => (
    <>
      <Floor />
      <Box x={1} y={1} z={0} w={2.2} d={1.4} h={0.5} />
      <Box x={1.3} y={1.25} z={0.5} w={0.7} d={0.7} h={0.9} stroke="rgb(61 123 255 / 0.7)" />
      <Box x={2.3} y={1.25} z={0.5} w={0.6} d={0.6} h={0.7} stroke="rgb(61 123 255 / 0.7)" />
      <Pipe d={path([0, 1.6, 0.9], [1.3, 1.6, 0.9], [1.3, 1.6, 1.6], [4.5, 1.6, 1.6], [4.5, 3.5, 1.6])} />
      <Pipe d={path([0, 2.1, 0.7], [2.6, 2.1, 0.7], [2.6, 2.1, 2.1], [5.2, 2.1, 2.1], [5.2, 3.6, 2.1])} color={C.blue} w={2} />
      <Pipe d={path([4.5, 0.4, 0], [4.5, 0.4, 2.6], [1, 0.4, 2.6])} w={1.6} flow={false} />
    </>
  ),
  spec: () => (
    <>
      <Floor />
      {[0, 1, 2].map((r) => (
        <Pipe key={r} d={path([0.4, 0.8 + r * 1.1, 1.4], [5.2, 0.8 + r * 1.1, 1.4])} color={r === 1 ? C.blue : C.cyan} w={2.6 - r * 0.4} flow={r === 0} />
      ))}
      {[1.2, 2.6, 4].map((x) => (
        <g key={x}>
          <Box x={x} y={0.55} z={1.25} w={0.28} d={0.5} h={0.3} stroke={C.cyan} />
          <Box x={x + 0.3} y={1.65} z={1.25} w={0.28} d={0.5} h={0.3} stroke="rgb(207 215 227 / 0.6)" />
        </g>
      ))}
      <g className="font-mono" fill="rgb(169 181 199 / 0.85)" style={{ fontSize: 9 }}>
        {["CLASS A1S · SS316L", "BW · SCH 10S", "FLG ASME B16.5"].map((t, i) => (
          <text key={t} x={400} y={58 + i * 16}>
            {t}
          </text>
        ))}
      </g>
    </>
  ),
  clash: () => (
    <>
      <Floor />
      <Box x={0.5} y={0.5} z={0} w={1.8} d={2.6} h={1.6} />
      <Box x={3.2} y={0.6} z={0} w={1.6} d={1.6} h={1.1} />
      <Pipe d={path([0, 2.2, 1.9], [5.6, 2.2, 1.9])} />
      <path d={path([2.8, 0, 1.6], [2.8, 3.8, 1.6])} stroke="rgb(207 215 227 / 0.55)" strokeWidth={7} strokeOpacity={0.35} fill="none" />
      {(() => {
        const [cx, cy] = P(2.8, 2.2, 1.85);
        return (
          <g>
            <circle cx={cx} cy={cy} r={16} fill="none" stroke={C.clash} className="animate-pulse-soft" style={{ transformOrigin: `${cx}px ${cy}px` }} />
            <circle cx={cx} cy={cy} r={4} fill={C.clash} />
            <path d={`M${cx} ${cy} L${cx + 60} ${cy - 50} L${cx + 80} ${cy - 50}`} stroke={C.clash} strokeOpacity={0.7} fill="none" />
            <Label x={cx + 84} y={cy - 47} text="HARD CLASH · PIPE/DUCT" />
          </g>
        );
      })()}
    </>
  ),
  scan: () => {
    // deterministic pseudo point cloud
    const dots: [number, number][] = [];
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 520; i++) {
      const face = i % 3;
      const a = rnd() * 5.6;
      const b = rnd() * 2.4;
      dots.push(face === 0 ? P(a, 0, b) : face === 1 ? P(0, (a / 5.6) * 3.8, b) : P(a, (b / 2.4) * 3.8, 0));
    }
    return (
      <>
        <g fill={C.cyan}>
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={0.9} opacity={0.25 + (i % 5) * 0.1} />
          ))}
        </g>
        <Box x={1.2} y={1.2} z={0} w={1.4} d={1} h={1.2} stroke="rgb(207 215 227 / 0.7)" />
        <Pipe d={path([2.6, 1.7, 0.9], [4.4, 1.7, 0.9], [4.4, 1.7, 2.2], [4.4, 0, 2.2])} />
        <Pipe d={path([0, 2.8, 1.9], [3.5, 2.8, 1.9])} color={C.blue} w={4} flow={false} />
      </>
    );
  },
  fab: () => (
    <>
      <Floor />
      {[0, 2, 4].map((x) => [0, 3].map((y) => <path key={`${x}${y}`} d={path([x + 0.5, y + 0.4, 0], [x + 0.5, y + 0.4, 2.8])} stroke="rgb(207 215 227 / 0.5)" strokeWidth={2} />))}
      <path d={path([0.5, 0.4, 2.8], [4.5, 0.4, 2.8], [4.5, 3.4, 2.8], [0.5, 3.4, 2.8], [0.5, 0.4, 2.8])} stroke="rgb(207 215 227 / 0.45)" strokeWidth={1.6} fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <Pipe key={i} d={path([0, 1 + i * 0.5, 2.3], [5.6, 1 + i * 0.5, 2.3])} color={i % 2 ? C.blue : C.cyan} w={1.8} flow={i === 0} />
      ))}
      <path d={path([1.6, 0.8, 0], [3.4, 0.8, 0], [3.4, 3, 0], [1.6, 3, 0], [1.6, 0.8, 0])} stroke={C.cyan} strokeDasharray="5 4" strokeOpacity={0.6} fill="none" />
    </>
  ),
};

export const artTitles: Record<ArtKind, string> = {
  pcw: "PCW SKID · SUPPLY / RETURN",
  spec: "SPEC EDITOR · CATALOG",
  clash: "AS-BUILT ⟷ NEW DESIGN",
  scan: "POINT CLOUD → BIM",
  fab: "FAB · CLEANROOM UTILITIES",
};

export function ProjectArt({ kind, className }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 600 400" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="400" fill="#08111f" />
      <g stroke="rgb(43 212 255 / 0.05)">
        {Array.from({ length: 26 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 24} 0V400`} />
        ))}
        {Array.from({ length: 18 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${i * 24}H600`} />
        ))}
      </g>
      <g>{scenes[kind]()}</g>
    </svg>
  );
}
