"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial } from "@react-three/drei";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* Shared scroll + pointer state, read inside the render loop (no React re-renders). */
const input = { scroll: 0, px: 0, py: 0 };

function useInputTracking() {
  useEffect(() => {
    const onScroll = () => {
      input.scroll = window.scrollY / Math.max(1, window.innerHeight);
    };
    const onMove = (e: PointerEvent) => {
      input.px = (e.clientX / window.innerWidth) * 2 - 1;
      input.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
}

/* A deep field of stars that drifts and tilts as you scroll. */
function Starfield({ dark, count }: { dark: boolean; count: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [new THREE.Color("#8B7CFF"), new THREE.Color("#22D3EE"), new THREE.Color("#F472B6"), new THREE.Color("#FFFFFF")];
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 22;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 6;
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, dt) => {
    const p = ref.current;
    if (!p) return;
    p.rotation.y += dt * 0.012;
    p.rotation.x = THREE.MathUtils.lerp(p.rotation.x, input.scroll * 0.18, 0.05);
    p.position.y = THREE.MathUtils.lerp(p.position.y, input.scroll * 1.2, 0.05);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={dark ? 0.06 : 0.05}
        sizeAttenuation
        vertexColors
        transparent
        opacity={dark ? 0.9 : 0.55}
        depthWrite={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

/* The hero centerpiece: a liquid glass core inside two orbiting rings. */
function Centerpiece({ dark, compact }: { dark: boolean; compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    // Sit to the right of the headline on wide screens, behind it on phones.
    const baseX = compact ? 0 : Math.min(viewport.width * 0.26, 3.2);
    const baseY = compact ? 0.6 : 0;
    g.position.x = THREE.MathUtils.lerp(g.position.x, baseX + input.px * 0.25, 0.06);
    // Lift away and shrink as the hero scrolls off, so it never sits behind later sections.
    g.position.y = THREE.MathUtils.lerp(g.position.y, baseY + input.scroll * 4.5 + input.py * 0.2, 0.08);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, input.px * 0.5, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -input.py * 0.35, 0.05);
    const s = (compact ? 0.75 : 1) * Math.max(0.0001, 1 - input.scroll * 1.1);
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, s, 0.08));
    g.visible = g.scale.x > 0.02;
    if (ringA.current) ringA.current.rotation.z += dt * 0.35;
    if (ringB.current) ringB.current.rotation.z -= dt * 0.22;
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.1}>
        <mesh>
          <icosahedronGeometry args={[1.25, 24]} />
          <MeshDistortMaterial
            color={dark ? "#6D5BFF" : "#7C5CFF"}
            emissive={dark ? "#1B1060" : "#2A1A7A"}
            emissiveIntensity={dark ? 0.6 : 0.25}
            roughness={0.08}
            metalness={0.35}
            clearcoat={1}
            clearcoatRoughness={0.1}
            iridescence={1}
            iridescenceIOR={1.4}
            distort={0.38}
            speed={1.8}
          />
        </mesh>
        <mesh scale={1.55}>
          <icosahedronGeometry args={[1.25, 2]} />
          <meshBasicMaterial color={dark ? "#22D3EE" : "#0891B2"} wireframe transparent opacity={dark ? 0.18 : 0.22} />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.012, 16, 160]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={dark ? 0.8 : 0.6} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, -0.4, 0.3]}>
        <torusGeometry args={[2.75, 0.008, 16, 180]} />
        <meshBasicMaterial color="#F472B6" transparent opacity={dark ? 0.7 : 0.5} />
      </mesh>
    </group>
  );
}

function Lights({ dark }: { dark: boolean }) {
  return (
    <>
      <ambientLight intensity={dark ? 0.35 : 0.8} />
      <pointLight position={[4, 3, 4]} intensity={dark ? 40 : 30} color="#22D3EE" />
      <pointLight position={[-4, -2, 3]} intensity={dark ? 35 : 25} color="#F472B6" />
      <directionalLight position={[0, 5, 5]} intensity={dark ? 0.8 : 1.2} />
      {/* Studio reflections built in code (no HDR download). */}
      <Environment resolution={128}>
        <Lightformer form="ring" intensity={3} color="#22D3EE" position={[3, 2, 4]} scale={3} />
        <Lightformer form="rect" intensity={2.5} color="#F472B6" position={[-4, -1, 2]} scale={[4, 2, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#FFFFFF" position={[0, 5, -2]} scale={[6, 1, 1]} />
      </Environment>
    </>
  );
}

export default function SceneBackground() {
  useInputTracking();
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const [compact, setCompact] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mqSmall = window.matchMedia("(max-width: 767px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setCompact(mqSmall.matches);
      setReduced(mqMotion.matches);
    };
    update();
    mqSmall.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqSmall.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={[1, compact ? 1.5 : 2]}
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
        fallback={null}
      >
        <Lights dark={dark} />
        <Starfield dark={dark} count={compact ? 900 : 2200} />
        <Centerpiece dark={dark} compact={compact} />
      </Canvas>
    </div>
  );
}
