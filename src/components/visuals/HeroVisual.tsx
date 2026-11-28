"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { HeroWireframe } from "./HeroWireframe";

/** Three.js is loaded only on the client, after the hero text has painted. */
const BimScene = dynamic(() => import("@/components/three/BimScene"), {
  ssr: false,
  loading: () => <HeroWireframe />,
});

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Renders the 3D model when WebGL is available, the SVG drawing otherwise. */
export function HeroVisual() {
  const reduced = useReducedMotion() ?? false;
  // Server render and first paint use the SVG; the client swaps to WebGL if supported.
  const webgl = useSyncExternalStore(
    () => () => {},
    () => hasWebGL(),
    () => false,
  );
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);

  // Pause the render loop while the hero is off-screen to save battery.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {!webgl ? (
        <HeroWireframe />
      ) : (
        <BimScene reduced={reduced} visible={visible} />
      )}
    </div>
  );
}
