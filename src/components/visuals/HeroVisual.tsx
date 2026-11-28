"use client";

import dynamic from "next/dynamic";
import { useRef, useSyncExternalStore, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { HeroWireframe } from "./HeroWireframe";

/** Three.js and Drei are only fetched in the browser, after the hero text has painted. */
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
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

/** Simplified scene on small screens (lighter geometry, no shadows). */
function useIsSmall() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia("(max-width: 767px)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia("(max-width: 767px)").matches,
    () => false,
  );
}

export function HeroVisual() {
  const reduced = useReducedMotion() ?? false;
  const small = useIsSmall();
  const webgl = useSyncExternalStore(
    () => () => {},
    () => hasWebGL(),
    () => false,
  );
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);

  // Pause rendering while the hero is off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      {!webgl ? <HeroWireframe /> : <HeroScene reduced={reduced} visible={visible} simple={small} />}
    </div>
  );
}
