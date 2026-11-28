"use client";

import { ContactShadows, Float } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const STONE = "#e9e8e1";
const INK = "#171916";
const GREEN = "#8baf78";

/** Thin edge-only box — the "wireframe" language of a BIM model. */
function Wire({
  size,
  position,
  rotation,
  color = INK,
  opacity = 0.55,
}: {
  size: [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  opacity?: number;
}) {
  const geo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <lineSegments geometry={geo} position={position} rotation={rotation}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  );
}

/** Solid, matte "stone" block that catches soft light and shadow. */
function Block({
  size,
  position,
  rotation,
  color = STONE,
}: {
  size: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.85} metalness={0} />
    </mesh>
  );
}

function Composition({ simple, reduced }: { simple: boolean; reduced: boolean }) {
  const root = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const pointer = useThree((s) => s.pointer);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (root.current) {
      const ty = reduced ? 0 : pointer.x * 0.45;
      const tx = reduced ? 0 : -pointer.y * 0.2;
      root.current.rotation.y += (ty + (reduced ? 0.5 : t * 0.05) - root.current.rotation.y) * Math.min(1, dt * 3);
      root.current.rotation.x += (tx - root.current.rotation.x) * Math.min(1, dt * 3);
    }
    if (orbit.current && !reduced) orbit.current.rotation.z = t * 0.12;
    if (ring.current && !reduced) ring.current.rotation.x = Math.sin(t * 0.3) * 0.2 + Math.PI / 2.4;
  });

  const floors = simple ? 3 : 5;
  const grid = simple ? [-0.8, 0.8] : [-1.2, 0, 1.2];

  return (
    <group ref={root} position={[0, -0.5, 0]} scale={0.72} rotation={[0.18, 0.5, 0]}>
      {/* Structural wireframe frame */}
      {grid.flatMap((x) =>
        grid.map((z) => (
          <Wire key={`c${x}${z}`} size={[0.08, floors * 0.9, 0.08]} position={[x, (floors * 0.9) / 2 - 0.9, z]} opacity={0.5} />
        )),
      )}
      {Array.from({ length: floors + 1 }, (_, i) => (
        <Wire key={`f${i}`} size={[2.8, 0.02, 2.8]} position={[0, i * 0.9 - 0.9, 0]} opacity={i === 0 ? 0.8 : 0.35} color={i === 0 ? GREEN : INK} />
      ))}

      {/* Solid architectural volumes */}
      <Float speed={simple ? 0.8 : 1.4} rotationIntensity={0.15} floatIntensity={0.35} floatingRange={[-0.05, 0.12]}>
        <Block size={[1.3, 0.5, 1.3]} position={[-1.7, 1.3, 0.6]} rotation={[0, 0.25, 0]} />
      </Float>
      <Float speed={simple ? 0.8 : 1.1} rotationIntensity={0.1} floatIntensity={0.3} floatingRange={[-0.04, 0.1]}>
        <Block size={[0.7, 1.4, 0.7]} position={[1.8, -0.6, -0.8]} rotation={[0, -0.4, 0]} color="#dcdbd2" />
      </Float>

      {/* Green accent geometry */}
      <mesh ref={orbit} position={[0, 1.2, 0]}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color={GREEN} wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring} position={[0, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 120]} />
        <meshBasicMaterial color={GREEN} transparent opacity={0.8} />
      </mesh>
      <Float speed={simple ? 0.6 : 1.8} floatIntensity={0.6}>
        <mesh position={[2.2, 2.1, 1.4]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color={GREEN} emissive={GREEN} emissiveIntensity={0.6} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}


/** Camera drifts down and in as the visitor scrolls past the hero. */
function ScrollCamera({ reduced }: { reduced: boolean }) {
  useFrame((state, dt) => {
    const p = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    const targetY = reduced ? 0.9 : 0.9 + p * 1.6;
    const targetZ = reduced ? 10 : 10 - p * 2;
    const cam = state.camera;
    const k = Math.min(1, dt * 2.5);
    cam.position.y += (targetY - cam.position.y) * k;
    cam.position.z += (targetZ - cam.position.z) * k;
    cam.lookAt(0, 0.4, 0);
  });
  return null;
}

export default function HeroScene({
  reduced = false,
  visible = true,
  simple = false,
}: {
  reduced?: boolean;
  visible?: boolean;
  simple?: boolean;
}) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={simple ? [1, 1.25] : [1, 1.75]}
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0.9, 10], fov: 32, near: 0.1, far: 100 }}
      shadows={!simple}
      gl={{ antialias: !simple, alpha: true, powerPreference: "high-performance" }}
      role="img"
      aria-label="Interactive 3D architectural model: a wireframe structural frame with solid volumes and a green accent form"
    >
      <ambientLight intensity={0.9} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.4}
        castShadow={!simple}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
      />
      <pointLight position={[-4, 3, 4]} intensity={simple ? 6 : 10} color={GREEN} distance={14} />
      <Composition simple={simple} reduced={reduced} />
      {!simple && <ContactShadows position={[0, -2.2, 0]} opacity={0.35} scale={9} blur={2.6} far={4} color="#171916" />}
      <ScrollCamera reduced={reduced} />
    </Canvas>
  );
}
