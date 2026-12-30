"use client";

import { Center, Float, Html, RoundedBox, Text3D } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import font from "three/examples/fonts/helvetiker_bold.typeface.json";
import { focus, world } from "./scroll-state";

export const COLORS = {
  cyan: "#00E5FF",
  mint: "#7CFFB2",
  pink: "#FF3D71",
  violet: "#8B7CFF",
  white: "#E8F7FF",
};

/* Fade/scale a station in and out as the camera reaches it. */
function useStationVisibility(index: number, ref: React.RefObject<THREE.Group>, baseScale = 1) {
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const f = focus(index);
    const s = baseScale * (0.55 + 0.45 * THREE.MathUtils.smoothstep(f, 0, 1));
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, s, 0.1));
    g.visible = f > 0.001 || Math.abs(world.t - index) < 1.2;
  });
}

/* ───────────────────────── 0 · Hero: the name in 3D ───────────────────────── */
export function HeroName({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  useStationVisibility(0, group, scale);
  const fontData = font as unknown as string;

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, world.px * 0.35, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -world.py * 0.2 + Math.sin(state.clock.elapsedTime * 0.6) * 0.03, 0.05);
  });

  return (
    <group ref={group} position={position}>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <Center position={[0, 1.05, 0]}>
          <Text3D font={fontData} size={0.42} height={0.08} letterSpacing={0.12} bevelEnabled bevelSize={0.01} bevelThickness={0.02} curveSegments={8}>
            MUHAMMAD
            <meshStandardMaterial color={COLORS.white} emissive={COLORS.cyan} emissiveIntensity={0.35} metalness={0.6} roughness={0.25} />
          </Text3D>
        </Center>
        <Center position={[0, -0.05, 0]}>
          <Text3D font={fontData} size={1.05} height={0.28} letterSpacing={0.02} bevelEnabled bevelSize={0.025} bevelThickness={0.05} curveSegments={10}>
            AJMAL KHAN
            <meshStandardMaterial color="#0B1622" emissive={COLORS.cyan} emissiveIntensity={0.75} metalness={0.8} roughness={0.2} />
          </Text3D>
        </Center>
        {/* Wireframe ghost behind the name */}
        <Center position={[0.06, -0.1, -0.35]}>
          <Text3D font={fontData} size={1.05} height={0.05} letterSpacing={0.02} curveSegments={4}>
            AJMAL KHAN
            <meshBasicMaterial color={COLORS.pink} wireframe transparent opacity={0.25} />
          </Text3D>
        </Center>
      </Float>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.25, 0]}>
        <torusGeometry args={[4.2, 0.008, 8, 200]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── 1 · About: a pulsing data core ───────────────────────── */
export function DataCore({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.InstancedMesh>(null);
  useStationVisibility(1, group, scale);
  const N = 6;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const m = mesh.current;
    const g = group.current;
    if (!m || !g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y += 0.004;
    g.rotation.x = Math.sin(t * 0.3) * 0.25;
    let i = 0;
    for (let x = 0; x < N; x++)
      for (let y = 0; y < N; y++)
        for (let z = 0; z < N; z++) {
          const px = (x - (N - 1) / 2) * 0.42;
          const py = (y - (N - 1) / 2) * 0.42;
          const pz = (z - (N - 1) / 2) * 0.42;
          const d = Math.sqrt(px * px + py * py + pz * pz);
          const wave = Math.sin(d * 3 - t * 2.2);
          const s = 0.08 + 0.1 * Math.max(0, wave);
          dummy.position.set(px * (1 + 0.08 * wave), py * (1 + 0.08 * wave), pz * (1 + 0.08 * wave));
          dummy.scale.setScalar(s);
          dummy.updateMatrix();
          m.setMatrixAt(i, dummy.matrix);
          color.set(wave > 0.6 ? COLORS.mint : COLORS.cyan).multiplyScalar(0.4 + 0.9 * Math.max(0, wave));
          m.setColorAt(i, color);
          i++;
        }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={group} position={position}>
      <instancedMesh ref={mesh} args={[undefined, undefined, N * N * N]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <mesh>
        <boxGeometry args={[2.9, 2.9, 2.9]} />
        <meshBasicMaterial color={COLORS.cyan} wireframe transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── 2 · Security: find the holes, fix them ───────────────────────── */
export function SecurityNet({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const scanner = useRef<THREE.Mesh>(null);
  useStationVisibility(2, group, scale);

  const R = 2.3;
  const COUNT = 90;
  const { points, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pts.push(new THREE.Vector3(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R));
    }
    const seg: number[] = [];
    for (let i = 0; i < COUNT; i++)
      for (let j = i + 1; j < COUNT; j++)
        if (pts[i].distanceTo(pts[j]) < 0.85) seg.push(...pts[i].toArray(), ...pts[j].toArray());
    return { points: pts, lines: new Float32Array(seg) };
  }, []);

  // Which nodes are "vulnerable" (red) right now.
  const state = useRef({ vulnerable: new Set<number>(), lastY: R + 1 });
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const col = useMemo(() => new THREE.Color(), []);
  const red = useMemo(() => new THREE.Color(COLORS.pink), []);
  const ok = useMemo(() => new THREE.Color(COLORS.cyan), []);
  const fixed = useMemo(() => new THREE.Color(COLORS.mint), []);

  const infect = () => {
    const v = state.current.vulnerable;
    v.clear();
    while (v.size < 11) v.add(Math.floor(Math.random() * COUNT));
  };

  useFrame((s) => {
    const g = group.current;
    const n = nodes.current;
    const sc = scanner.current;
    if (!g || !n || !sc) return;
    const t = s.clock.elapsedTime;
    g.rotation.y += 0.003;

    // The scanner sweeps top → bottom every 4.5 s; a new set of holes appears at the top.
    const phase = (t % 4.5) / 4.5;
    const sy = R + 0.3 - phase * (2 * R + 0.6);
    if (sy > state.current.lastY) infect();
    state.current.lastY = sy;
    sc.position.y = sy;
    const ringR = Math.sqrt(Math.max(0, R * R - sy * sy)) + 0.15;
    sc.scale.setScalar(Math.max(0.05, ringR));

    points.forEach((p, i) => {
      const vulnerable = state.current.vulnerable.has(i);
      const scanned = p.y > sy; // the scanner has already passed this node
      const pulse = vulnerable && !scanned ? 1 + 0.6 * Math.abs(Math.sin(t * 6 + i)) : 1;
      dummy.position.copy(p);
      dummy.scale.setScalar((vulnerable ? 0.11 : 0.055) * pulse);
      dummy.updateMatrix();
      n.setMatrixAt(i, dummy.matrix);
      if (vulnerable) col.copy(scanned ? fixed : red).multiplyScalar(scanned ? 1.6 : 2.2);
      else col.copy(ok).multiplyScalar(0.9);
      n.setColorAt(i, col);
    });
    n.instanceMatrix.needsUpdate = true;
    if (n.instanceColor) n.instanceColor.needsUpdate = true;
  });

  return (
    <group ref={group} position={position}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={COLORS.cyan} transparent opacity={0.22} />
      </lineSegments>
      <instancedMesh ref={nodes} args={[undefined, undefined, COUNT]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <mesh ref={scanner} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.012, 8, 128]} />
        <meshBasicMaterial color={COLORS.mint} toneMapped={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[R * 0.42, 1]} />
        <meshBasicMaterial color={COLORS.cyan} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[R * 0.4, 3]} />
        <meshStandardMaterial color="#010508" metalness={1} roughness={0.35} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── 3 · Skills: a small galaxy ───────────────────────── */
const ORBITS: { radius: number; tilt: number; speed: number; color: string; items: string[] }[] = [
  { radius: 1.55, tilt: 0.35, speed: 0.35, color: COLORS.pink, items: ["App Security", "API Security", "RLS", "OAuth / PKCE", "Code Review"] },
  { radius: 2.35, tilt: -0.25, speed: -0.22, color: COLORS.violet, items: ["LLMs", "RAG", "LangChain", "Multi-Agent", "Pinecone", "OpenAI", "Anthropic"] },
  { radius: 3.15, tilt: 0.15, speed: 0.14, color: COLORS.cyan, items: ["React", "TypeScript", "Python", "FastAPI", "Node.js", "PostgreSQL", "Redis", "WebSockets"] },
  { radius: 3.9, tilt: -0.1, speed: -0.09, color: COLORS.mint, items: ["AWS", "Docker", "CI/CD", "Stripe", "Sentry", "Jenkins"] },
];

export function SkillsGalaxy({ position, scale, labels }: { position: [number, number, number]; scale: number; labels: boolean }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Group | null)[]>([]);
  const tags = useRef<HTMLDivElement[]>([]);
  useStationVisibility(3, group, scale);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.35 - world.py * 0.15, 0.05);
    rings.current.forEach((r, i) => {
      if (r) r.rotation.y += ORBITS[i].speed * dt;
    });
    const show = focus(3) > 0.25;
    tags.current.forEach((el) => el && (el.style.display = show ? "block" : "none"));
    // depth fade
    let k = 0;
    rings.current.forEach((r, i) => {
      if (!r) return;
      ORBITS[i].items.forEach((_, j) => {
        const el = tags.current[k++];
        if (!el || !show) return;
        const a = (j / ORBITS[i].items.length) * Math.PI * 2;
        tmp.set(Math.cos(a) * ORBITS[i].radius, 0, Math.sin(a) * ORBITS[i].radius).applyMatrix4(r.matrixWorld);
        const depth = THREE.MathUtils.clamp((tmp.z - g.position.z + 4) / 8, 0, 1);
        el.style.opacity = String(0.25 + depth * 0.75);
      });
    });
  });

  let tagIndex = 0;
  return (
    <group ref={group} position={position}>
      <mesh>
        <sphereGeometry args={[0.7, 48, 48]} />
        <meshStandardMaterial color="#120A2A" emissive={COLORS.violet} emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <pointLight color={COLORS.violet} intensity={30} distance={8} />
      {ORBITS.map((o, i) => (
        <group key={o.radius} rotation={[o.tilt, 0, o.tilt * 0.5]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[o.radius, 0.006, 8, 220]} />
            <meshBasicMaterial color={o.color} transparent opacity={0.45} />
          </mesh>
          <group
            ref={(el) => {
              rings.current[i] = el;
            }}
          >
            {o.items.map((item, j) => {
              const a = (j / o.items.length) * Math.PI * 2;
              const idx = tagIndex++;
              return (
                <group key={item} position={[Math.cos(a) * o.radius, 0, Math.sin(a) * o.radius]}>
                  <mesh>
                    <sphereGeometry args={[0.07, 16, 16]} />
                    <meshBasicMaterial color={o.color} toneMapped={false} />
                  </mesh>
                  {labels && (
                    <Html center distanceFactor={9} zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
                      <div
                        ref={(el) => {
                          if (el) tags.current[idx] = el;
                        }}
                        className="whitespace-nowrap rounded-md border px-2 py-0.5 font-mono text-[12px] font-medium text-white backdrop-blur"
                        style={{ borderColor: `${o.color}66`, background: "rgba(3,5,8,0.65)", boxShadow: `0 0 16px ${o.color}55`, transform: "translateY(-18px)" }}
                      >
                        {item}
                      </div>
                    </Html>
                  )}
                </group>
              );
            })}
          </group>
        </group>
      ))}
    </group>
  );
}

/* ───────────────────────── 4 · Projects: a ring of glass panels ───────────────────────── */
const PANELS = ["PROTAIGE", "WORKBOT", "CONNECT", "GIDDYOPS", "REZOLVE", "MARKET"];

export function ProjectsRing({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Group>(null);
  useStationVisibility(4, group, scale);
  const fontData = font as unknown as string;

  const texts = useRef<(THREE.Group | null)[]>([]);
  const normal = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.y += dt * 0.18 + (world.t - 4) * 0.004;
    // Letters seen from behind read mirrored, so only the panels facing the camera show their name.
    texts.current.forEach((t) => {
      if (!t || !t.parent) return;
      normal.set(0, 0, 1).applyQuaternion(t.parent.getWorldQuaternion(new THREE.Quaternion()));
      t.visible = normal.z > 0.15;
    });
    if (group.current) group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.18 - world.py * 0.1, 0.05);
  });

  return (
    <group ref={group} position={position}>
      <group ref={ring}>
        {PANELS.map((name, i) => {
          const a = (i / PANELS.length) * Math.PI * 2;
          const r = 3.4;
          const color = [COLORS.cyan, COLORS.violet, COLORS.mint, COLORS.pink][i % 4];
          return (
            <group key={name} position={[Math.sin(a) * r, 0, Math.cos(a) * r]} rotation={[0, a, 0]}>
              <RoundedBox args={[2.2, 1.35, 0.06]} radius={0.08} smoothness={4}>
                <meshPhysicalMaterial color="#071019" metalness={0.2} roughness={0.15} transmission={0.6} thickness={0.5} transparent opacity={0.85} />
              </RoundedBox>
              <mesh position={[0, 0, 0.035]}>
                <planeGeometry args={[2.2, 1.35]} />
                <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
              </mesh>
              <mesh position={[0, -0.6, 0.04]}>
                <planeGeometry args={[2.1, 0.03]} />
                <meshBasicMaterial color={color} toneMapped={false} />
              </mesh>
              <Center
                position={[0, 0.05, 0.06]}
                ref={(el: THREE.Group | null) => {
                  texts.current[i] = el;
                }}
              >
                <Text3D font={fontData} size={0.22} height={0.03} curveSegments={4}>
                  {name}
                  <meshBasicMaterial color={color} toneMapped={false} />
                </Text3D>
              </Center>
            </group>
          );
        })}
      </group>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
        <ringGeometry args={[3.2, 3.25, 128]} />
        <meshBasicMaterial color={COLORS.cyan} transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── 5 · Experience: a helix timeline ───────────────────────── */
const MILESTONES = [
  { label: "Intern · Experts Cloud", year: "2020", color: COLORS.mint },
  { label: "Full Stack · Experts Cloud", year: "2020–22", color: COLORS.cyan },
  { label: "Full Stack · WorkHub", year: "2022–23", color: COLORS.violet },
  { label: "Senior · WorkHub", year: "2023–now", color: COLORS.cyan },
  { label: "Senior · Protaigé", year: "2025–now", color: COLORS.pink },
];

export function TimelineHelix({ position, scale, labels }: { position: [number, number, number]; scale: number; labels: boolean }) {
  const group = useRef<THREE.Group>(null);
  const tags = useRef<HTMLDivElement[]>([]);
  useStationVisibility(5, group, scale);

  const { curve, marks } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const turns = 2.2;
    for (let i = 0; i <= 160; i++) {
      const k = i / 160;
      const a = k * Math.PI * 2 * turns;
      pts.push(new THREE.Vector3(Math.cos(a) * 1.6, -2.6 + k * 5.2, Math.sin(a) * 1.6));
    }
    const c = new THREE.CatmullRomCurve3(pts);
    const m = MILESTONES.map((_, i) => c.getPointAt(0.08 + (i / (MILESTONES.length - 1)) * 0.84));
    return { curve: c, marks: m };
  }, []);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.25;
    const show = focus(5) > 0.25;
    tags.current.forEach((el) => el && (el.style.display = show ? "block" : "none"));
  });

  return (
    <group ref={group} position={position}>
      <mesh>
        <tubeGeometry args={[curve, 300, 0.035, 8, false]} />
        <meshBasicMaterial color={COLORS.cyan} toneMapped={false} transparent opacity={0.85} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.02, 0.02, 5.6, 8]} />
        <meshBasicMaterial color={COLORS.violet} transparent opacity={0.5} />
      </mesh>
      {marks.map((p, i) => (
        <group key={MILESTONES[i].label} position={p}>
          <mesh>
            <icosahedronGeometry args={[0.16, 1]} />
            <meshBasicMaterial color={MILESTONES[i].color} toneMapped={false} />
          </mesh>
          {labels && (
            <Html center distanceFactor={9} zIndexRange={[30, 0]} style={{ pointerEvents: "none" }}>
              <div
                ref={(el) => {
                  if (el) tags.current[i] = el;
                }}
                className="whitespace-nowrap rounded-md border px-2 py-1 font-mono text-[12px] text-white"
                style={{ borderColor: `${MILESTONES[i].color}66`, background: "rgba(3,5,8,0.7)", transform: "translateX(70px)" }}
              >
                <span style={{ color: MILESTONES[i].color }}>{MILESTONES[i].year}</span> · {MILESTONES[i].label}
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

/* ───────────────────────── 6 · Contact: a portal ───────────────────────── */
export function Portal({ position, scale }: { position: [number, number, number]; scale: number }) {
  const group = useRef<THREE.Group>(null);
  const swirl = useRef<THREE.Points>(null);
  const r1 = useRef<THREE.Mesh>(null);
  const r2 = useRef<THREE.Mesh>(null);
  useStationVisibility(6, group, scale);

  const positions = useMemo(() => {
    const n = 2500;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 0.2 + Math.pow(Math.random(), 0.6) * 2.6;
      const a = Math.random() * Math.PI * 2 + r * 1.8;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }
    return arr;
  }, []);

  useFrame((_, dt) => {
    if (swirl.current) swirl.current.rotation.z -= dt * 0.5;
    if (r1.current) r1.current.rotation.z += dt * 0.3;
    if (r2.current) r2.current.rotation.z -= dt * 0.2;
  });

  return (
    <group ref={group} position={position}>
      <mesh ref={r1}>
        <torusGeometry args={[3, 0.06, 16, 200]} />
        <meshBasicMaterial color={COLORS.cyan} toneMapped={false} />
      </mesh>
      <mesh ref={r2}>
        <torusGeometry args={[3.35, 0.015, 8, 200, Math.PI * 1.5]} />
        <meshBasicMaterial color={COLORS.pink} toneMapped={false} />
      </mesh>
      <points ref={swirl}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.035} color={COLORS.violet} transparent opacity={0.9} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <mesh position={[0, 0, -0.2]}>
        <circleGeometry args={[2.95, 64]} />
        <meshBasicMaterial color="#020409" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
