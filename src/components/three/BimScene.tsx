"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ─────────────────────────────────────────────────────────────
   Procedural BIM model — a 5-storey building with structural
   frame, slabs, process piping, a duct run and a coordination
   clash. Built in code so it stays light (no GLB download).
   ───────────────────────────────────────────────────────────── */

const FLOORS = 5;
const FLOOR_H = 2.2;
const W = 8;
const D = 5.5;
const COL_X = [-W / 2 + 0.5, 0, W / 2 - 0.5];
const COL_Z = [-D / 2 + 0.5, D / 2 - 0.5];

const CYAN = new THREE.Color("#2bd4ff");
const BLUE = new THREE.Color("#3d7bff");
const CLASH = new THREE.Color("#ff6b4a");
const STEEL = new THREE.Color("#a9b5c7");

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

/** Wireframe box: translucent body + crisp edges, like a Revit element. */
function Element({
  position,
  size,
  color = STEEL,
  fill = 0.16,
  edge = 0.6,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color?: THREE.Color;
  fill?: number;
  edge?: number;
}) {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#12233d" transparent opacity={fill} depthWrite={false} roughness={0.6} metalness={0.3} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={color} transparent opacity={edge} />
      </lineSegments>
    </group>
  );
}

/** A floor: slab + beams. Scales in with a staggered construction sequence. */
function Floor({ index, progressRef }: { index: number; progressRef: React.RefObject<number[]> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const p = easeOut(progressRef.current?.[index] ?? 1);
    if (ref.current) {
      ref.current.scale.set(1, 0.001 + p, 1);
      ref.current.visible = p > 0.001;
    }
  });
  return (
    <group ref={ref} position={[0, index * FLOOR_H, 0]}>
      <Element position={[0, 0, 0]} size={[W, 0.22, D]} edge={0.8} color={CYAN} />
      {COL_Z.map((z) => (
        <Element key={`bx${z}`} position={[0, 0, z]} size={[W, 0.3, 0.3]} />
      ))}
      {COL_X.map((x) => (
        <Element key={`bz${x}`} position={[x, 0, 0]} size={[0.3, 0.3, D]} />
      ))}
    </group>
  );
}

/** Columns rise from the ground in sequence before the floors above. */
function Columns({ progressRef }: { progressRef: React.RefObject<number[]> }) {
  const h = FLOORS * FLOOR_H;
  const refs = useRef<(THREE.Group | null)[]>([]);
  const positions = useMemo(
    () => COL_X.flatMap((x) => COL_Z.map((z) => [x, z] as const)),
    [],
  );
  useFrame(() => {
    positions.forEach((_, i) => {
      const g = refs.current[i];
      if (!g) return;
      const p = easeOut(progressRef.current?.[FLOORS + (i % 3)] ?? 1);
      g.scale.set(1, Math.max(p, 0.001), 1);
    });
  });
  return (
    <>
      {positions.map(([x, z], i) => (
        <group key={`${x}-${z}`} ref={(el) => void (refs.current[i] = el)} position={[x, 0, z]}>
          <Element position={[0, h / 2, 0]} size={[0.42, h, 0.42]} color={CYAN} edge={0.7} />
        </group>
      ))}
    </>
  );
}

/** A tube along a curve whose draw range grows — pipes are "drawn" in. */
function Pipe({
  points,
  color,
  radius = 0.09,
  index,
  progressRef,
  flow = 14,
}: {
  points: [number, number, number][];
  color: THREE.Color;
  radius?: number;
  index: number;
  progressRef: React.RefObject<number[]>;
  flow?: number;
}) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), [points]);
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 160, radius, 12, false), [curve, radius]);
  const total = geo.index ? geo.index.count : 0;
  const particles = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    const p = easeOut(progressRef.current?.[index] ?? 1);
    geo.setDrawRange(0, Math.floor(total * p));
    if (particles.current) {
      particles.current.visible = p > 0.98;
      if (p > 0.98) {
        const t = state.clock.elapsedTime;
        for (let i = 0; i < flow; i++) {
          const u = (t * 0.09 + i / flow) % 1;
          const pt = curve.getPointAt(u);
          dummy.position.copy(pt);
          dummy.scale.setScalar(0.5 + 0.5 * Math.sin((u + t) * 6));
          dummy.updateMatrix();
          particles.current.setMatrixAt(i, dummy.matrix);
        }
        particles.current.instanceMatrix.needsUpdate = true;
      }
    }
    if (matRef.current) matRef.current.emissiveIntensity = 0.6 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.15;
  });

  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial ref={matRef} color={color} emissive={color} emissiveIntensity={0.6} roughness={0.35} metalness={0.6} />
      </mesh>
      <instancedMesh ref={particles} args={[undefined, undefined, flow]}>
        <sphereGeometry args={[0.1, 10, 10]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/** Pulsing coordination clash marker. */
function Clash({ position, progressRef }: { position: [number, number, number]; progressRef: React.RefObject<number[]> }) {
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const p = easeOut(progressRef.current?.[7] ?? 1);
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 3) * 0.12;
    if (core.current) core.current.scale.setScalar(p * pulse);
    if (halo.current) {
      const k = (t * 0.6) % 1;
      halo.current.scale.setScalar(p * (0.6 + k * 2.4));
      (halo.current.material as THREE.MeshBasicMaterial).opacity = p * (1 - k) * 0.5;
    }
  });
  return (
    <group position={position}>
      <mesh ref={core}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial color={CLASH} emissive={CLASH} emissiveIntensity={1.4} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.5, 24, 24]} />
        <meshBasicMaterial color={CLASH} transparent opacity={0.4} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Model({ reduced }: { reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const progress = useRef<number[]>(new Array(FLOORS + 8).fill(0));
  const elapsed = useRef(0);

  const top = FLOORS * FLOOR_H;
  const pipes = useMemo(
    () => [
      {
        points: [
          [-W / 2 - 1.4, 1.0, D / 2 - 0.9],
          [-W / 2 + 0.2, 1.0, D / 2 - 0.9],
          [-1.5, 1.0, D / 2 - 0.9],
          [-1.5, 3.4, D / 2 - 0.9],
          [1.2, 3.4, D / 2 - 0.9],
          [1.2, 3.4, -0.4],
          [W / 2 + 1.4, 3.4, -0.4],
        ] as [number, number, number][],
        color: CYAN,
        radius: 0.09,
      },
      {
        points: [
          [-W / 2 - 1.4, 1.4, -D / 2 + 0.9],
          [0.4, 1.4, -D / 2 + 0.9],
          [0.4, 1.4, 0.6],
          [0.4, 5.3, 0.6],
          [0.4, 5.3, 2.4],
          [W / 2 + 1.4, 5.3, 2.4],
        ] as [number, number, number][],
        color: BLUE,
        radius: 0.08,
      },
      {
        points: [
          [-2.6, top - 1.1, -2.0],
          [-2.6, top - 1.1, 2.0],
          [2.8, top - 1.1, 2.0],
          [2.8, top - 1.1, -2.0],
          [-2.6, top - 1.1, -2.0],
        ] as [number, number, number][],
        color: STEEL,
        radius: 0.05,
      },
    ],
    [top],
  );

  useFrame((state, dt) => {
    const pointer = state.pointer;
    if (!reduced) elapsed.current += dt;
    const t = reduced ? 99 : elapsed.current;

    // Construction sequence: columns first, then floors bottom-up, then services.
    for (let i = 0; i < FLOORS; i++) progress.current[i] = clamp01((t - 0.4 - i * 0.55) / 0.9);
    for (let i = 0; i < 6; i++) progress.current[FLOORS + i] = clamp01((t - 0.2 - i * 0.12) / 0.9);
    progress.current[7] = clamp01((t - 4.6) / 0.6);
    for (let i = 0; i < 3; i++) progress.current[11 + i] = clamp01((t - 3.2 - i * 0.5) / 1.4);

    if (root.current) {
      const targetY = -0.55 + (reduced ? 0 : pointer.x * 0.35);
      const targetX = reduced ? 0.22 : 0.22 - pointer.y * 0.12;
      root.current.rotation.y += (targetY + (reduced ? 0 : t * 0.04) - root.current.rotation.y) * 0.08;
      root.current.rotation.x += (targetX - root.current.rotation.x) * 0.08;
    }
  });

  return (
    <group ref={root} position={[0, -2.2, 0]} scale={0.9}>
      {Array.from({ length: FLOORS }, (_, i) => (
        <Floor key={i} index={i} progressRef={progress} />
      ))}
      <Columns progressRef={progress} />
      {pipes.map((p, i) => (
        <Pipe key={i} index={11 + i} points={p.points} color={p.color} radius={p.radius} progressRef={progress} flow={i === 2 ? 0 : 14} />
      ))}
      <Clash position={[0.4, 3.6, 0.8]} progressRef={progress} />
      {/* ground grid */}
      <gridHelper args={[36, 36, "#2bd4ff", "#1b3450"]} position={[0, -0.01, 0]} />
    </group>
  );
}

export default function BimScene({ reduced = false, visible = true }: { reduced?: boolean; visible?: boolean }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      frameloop={visible && !reduced ? "always" : "demand"}
      camera={{ position: [21, 14, 21], fov: 28, near: 0.1, far: 200 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ camera }) => camera.lookAt(0, 3.4, 0)}
      aria-label="Interactive 3D BIM model of a five-storey building with structural frame and coordinated piping"
      role="img"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[10, 16, 6]} intensity={1.1} />
      <pointLight position={[-7, 9, 7]} intensity={30} color="#2bd4ff" distance={30} />
      <pointLight position={[8, 4, -6]} intensity={14} color="#3d7bff" distance={24} />
      <Model reduced={reduced} />
    </Canvas>
  );
}
