"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { measureSections, updateT, world } from "./scroll-state";
import { COLORS, DataCore, HeroName, Portal, ProjectsRing, SecurityNet, SkillsGalaxy, TimelineHelix } from "./stations";

/* Every section has a "station" in the 3D world, one below the other. */
const GAP = 13;
const stationY = (i: number) => -i * GAP;

/* Which side of the screen each station sits on (the text panel takes the other side). */
const SIDE = [0, 1, -1, 1, 0, -1, 0];

function useLayout() {
  const { viewport } = useThree();
  const compact = viewport.aspect < 0.9;
  const x = (i: number) => (compact ? 0 : SIDE[i] * Math.min(viewport.width * 0.26, 4.2));
  // On phones the objects sit behind the text, smaller and further back.
  const scale = compact ? 0.62 : 1;
  const heroScale = Math.min(1, (viewport.width / 9.2) * (compact ? 1.05 : 1));
  return { compact, x, scale, heroScale };
}

function CameraRig() {
  const { camera } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    updateT();
    const t = world.t;
    const frac = t - Math.floor(t);
    const y = -t * GAP;
    // Pull back a little between stations, so each transition feels like a flight.
    const z = 10 + Math.sin(frac * Math.PI) * 2.2;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, world.px * 0.6, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, y + world.py * 0.4, 0.12);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, z, 0.08);
    look.set(0, camera.position.y - world.py * 0.4, 0);
    camera.lookAt(look);
    camera.rotation.z = Math.sin(frac * Math.PI) * 0.04 * (Math.floor(t) % 2 === 0 ? 1 : -1);
  });
  return null;
}

/* A long column of drifting particles the camera falls through. */
function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => {
    const p = new Float32Array(count * 3);
    const c = new Float32Array(count * 3);
    const palette = [COLORS.cyan, COLORS.violet, COLORS.pink, COLORS.white].map((h) => new THREE.Color(h));
    const top = 8;
    const bottom = stationY(6) - 10;
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 40;
      p[i * 3 + 1] = bottom + Math.random() * (top - bottom);
      p[i * 3 + 2] = -Math.random() * 30 + 4;
      const col = palette[i % palette.length];
      c[i * 3] = col.r;
      c[i * 3 + 1] = col.g;
      c[i * 3 + 2] = col.b;
    }
    return { positions: p, colors: c };
  }, [count]);

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.05) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.8} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* A faint grid floor under the hero, like a launch pad. */
function Grid() {
  return (
    <gridHelper
      args={[60, 60, COLORS.cyan, "#0B2A33"]}
      position={[0, -3.2, -6]}
      onUpdate={(g) => {
        const m = g.material as THREE.Material;
        m.transparent = true;
        m.opacity = 0.3;
      }}
    />
  );
}

function Scene({ fx }: { fx: boolean }) {
  const { compact, x, scale, heroScale } = useLayout();
  return (
    <>
      <color attach="background" args={["#030508"]} />
      <fog attach="fog" args={["#030508", 14, 34]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 6]} intensity={1.2} color={COLORS.white} />
      <pointLight position={[-6, 2, 4]} intensity={40} color={COLORS.pink} distance={30} />
      <pointLight position={[6, -2, 4]} intensity={40} color={COLORS.cyan} distance={30} />

      <CameraRig />
      <Dust count={compact ? 1800 : 4500} />
      <Grid />

      <HeroName position={[0, stationY(0) + (compact ? 1.3 : 0.9), 0]} scale={heroScale} />
      <DataCore position={[x(1), stationY(1), 0]} scale={scale} />
      <SecurityNet position={[x(2), stationY(2), 0]} scale={scale} />
      <SkillsGalaxy position={[x(3), stationY(3), 0]} scale={scale * 0.95} labels={!compact} />
      <ProjectsRing position={[x(4), stationY(4) + (compact ? 1.6 : 2.3), -2]} scale={scale * 1.15} />
      <TimelineHelix position={[x(5), stationY(5), 0]} scale={scale} labels={!compact} />
      <Portal position={[x(6), stationY(6), -1]} scale={scale} />

      {fx && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.35} luminanceSmoothing={0.25} />
          <Vignette eskil={false} offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </>
  );
}

export default function World() {
  const [compactScreen, setCompactScreen] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      world.px = (e.clientX / window.innerWidth) * 2 - 1;
      world.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const remeasure = () => {
      measureSections();
      updateT();
    };
    remeasure();
    // Sections change height while their content animates in; keep the map fresh.
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    window.addEventListener("resize", remeasure);
    window.addEventListener("pointermove", onMove, { passive: true });

    const mq = window.matchMedia("(max-width: 767px)");
    const mr = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => {
      setCompactScreen(mq.matches);
      setReduced(mr.matches);
    };
    upd();
    mq.addEventListener("change", upd);
    mr.addEventListener("change", upd);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("pointermove", onMove);
      mq.removeEventListener("change", upd);
      mr.removeEventListener("change", upd);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={[1, compactScreen ? 1.5 : 1.75]}
        camera={{ position: [0, 0, 10], fov: 50, near: 0.1, far: 80 }}
        gl={{ antialias: !compactScreen, powerPreference: "high-performance" }}
        frameloop={reduced ? "demand" : "always"}
        onCreated={() => document.documentElement.classList.add("webgl")}
        fallback={null}
      >
        <Scene fx={!compactScreen} />
      </Canvas>
    </div>
  );
}
