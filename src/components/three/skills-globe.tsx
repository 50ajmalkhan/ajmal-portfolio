"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const RADIUS = 2.3;

/* Evenly spread points on a sphere (Fibonacci lattice). */
function spherePoints(n: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push(new THREE.Vector3(Math.cos(t) * r * RADIUS, y * RADIUS, Math.sin(t) * r * RADIUS));
  }
  return pts;
}

function Globe({ skills, reduced }: { skills: string[]; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const points = useMemo(() => spherePoints(skills.length), [skills.length]);
  const drag = useRef({ active: false, x: 0, y: 0, vx: 0.0025, vy: 0 });
  const world = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const d = drag.current;
    const up = () => (d.active = false);
    const move = (e: PointerEvent) => {
      if (!d.active) return;
      d.vx = (e.clientX - d.x) * 0.0006;
      d.vy = (e.clientY - d.y) * 0.0006;
      d.x = e.clientX;
      d.y = e.clientY;
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const d = drag.current;
    if (!reduced || d.active) {
      g.rotation.y += d.vx;
      g.rotation.x = THREE.MathUtils.clamp(g.rotation.x + d.vy, -0.8, 0.8);
    }
    if (!d.active) {
      // Ease back to a slow idle spin after a drag.
      d.vx = THREE.MathUtils.lerp(d.vx, 0.0025, 0.02);
      d.vy = THREE.MathUtils.lerp(d.vy, 0, 0.05);
    }
    // Fade and shrink the labels on the far side of the globe.
    points.forEach((p, i) => {
      const el = labels.current[i];
      if (!el) return;
      world.copy(p).applyMatrix4(g.matrixWorld);
      const depth = (world.z + RADIUS) / (2 * RADIUS); // 0 = back, 1 = front
      el.style.opacity = String(0.18 + depth * 0.82);
      el.style.transform = `scale(${0.75 + depth * 0.35})`;
    });
  });

  return (
    <group
      ref={group}
      onPointerDown={(e) => {
        drag.current.active = true;
        drag.current.x = e.clientX;
        drag.current.y = e.clientY;
      }}
    >
      <mesh>
        <sphereGeometry args={[RADIUS * 0.96, 48, 48]} />
        <meshBasicMaterial color="#7C5CFF" transparent opacity={0.04} />
      </mesh>
      <mesh>
        <sphereGeometry args={[RADIUS * 0.97, 24, 16]} />
        <meshBasicMaterial color="#22D3EE" wireframe transparent opacity={0.12} />
      </mesh>
      {points.map((p, i) => (
        <Html key={skills[i]} position={p} center zIndexRange={[40, 0]}>
          <div
            ref={(el) => {
              labels.current[i] = el;
            }}
            className="select-none whitespace-nowrap rounded-full border border-accent/30 bg-card/80 px-2.5 py-1 font-mono text-[11px] font-medium text-ink shadow-[0_0_18px_rgba(124,92,255,0.25)] backdrop-blur dark:border-accent-dark/30 dark:bg-card-dark/70 dark:text-ink-dark"
          >
            {skills[i]}
          </div>
        </Html>
      ))}
    </group>
  );
}

export default function SkillsGlobe({ skills }: { skills: string[] }) {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="relative h-[360px] w-full cursor-grab touch-pan-y active:cursor-grabbing md:h-[460px]">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 50 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} fallback={null}>
        <Globe skills={skills} reduced={reduced} />
      </Canvas>
    </div>
  );
}
