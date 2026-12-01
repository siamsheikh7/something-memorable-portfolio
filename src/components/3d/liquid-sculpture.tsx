"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
} from "@react-three/drei";
import type { Group, Mesh, MeshPhysicalMaterial } from "three";
import { pointer } from "@/lib/state/pointer";
import { heroScroll } from "@/lib/state/scroll";

type DistortMaterial = MeshPhysicalMaterial & { distort: number };

/**
 * The hero's liquid sculpture: a continuously undulating metallic form
 * with two orbiting droplets. Reacts to the pointer and compresses as
 * the visitor scrolls away (via shared refs, no React re-renders).
 */
export function LiquidSculpture() {
  const group = useRef<Group>(null);
  const mesh = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const g = group.current;
    const m = mesh.current;
    if (!g || !m) return;

    const t = state.clock.elapsedTime;
    const damp = 1 - Math.exp(-3.2 * delta);

    g.rotation.y += delta * 0.12;
    const targetX = Math.sin(t * 0.3) * 0.12 + pointer.y * 0.22;
    g.rotation.x += (targetX - g.rotation.x) * damp;

    const targetPX = pointer.x * 0.5;
    g.position.x += (targetPX - g.position.x) * damp;
    g.position.y += (Math.sin(t * 0.5) * 0.18 - g.position.y) * damp;

    const targetScale = 1 - heroScroll.current * 0.45;
    const s = g.scale.x + (targetScale - g.scale.x) * damp;
    g.scale.setScalar(s);

    const mat = m.material as DistortMaterial;
    mat.distort = 0.42 + Math.sin(t * 0.4) * 0.08;
  });

  return (
    <Float speed={1.3} rotationIntensity={0.35} floatIntensity={0.7}>
      <group ref={group}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.85, 48]} />
          <MeshDistortMaterial
            color="#a7b6ff"
            metalness={0.95}
            roughness={0.12}
            envMapIntensity={1.5}
            distort={0.45}
            speed={1.6}
          />
        </mesh>
        {/* orbiting droplets — same liquid material, carried by the group's rotation */}
        <mesh position={[2.7, 0.9, -0.6]} scale={0.16}>
          <icosahedronGeometry args={[1, 24]} />
          <MeshDistortMaterial
            color="#8fb0ff"
            metalness={0.95}
            roughness={0.15}
            envMapIntensity={1.4}
            distort={0.3}
            speed={2}
          />
        </mesh>
        <mesh position={[-2.5, -1.1, 0.5]} scale={0.1}>
          <icosahedronGeometry args={[1, 24]} />
          <MeshDistortMaterial
            color="#c0a6ff"
            metalness={0.9}
            roughness={0.18}
            envMapIntensity={1.3}
            distort={0.35}
            speed={2.4}
          />
        </mesh>
      </group>
    </Float>
  );
}

/** Local, offline environment map built from Lightformers — no HDR download. */
export function SculptureLighting() {
  return (
    <Environment resolution={256}>
      <color attach="background" args={["#0a0b14"]} />
      {/* soft key from above */}
      <Lightformer
        intensity={4}
        position={[0, 5, 0]}
        rotation-x={Math.PI / 2}
        scale={[10, 10, 1]}
        color="#b0c4ff"
      />
      {/* violet wash left, electric rim right, warm floor bounce */}
      <Lightformer
        intensity={2.2}
        position={[-5, 1, 1]}
        rotation-y={Math.PI / 2}
        scale={[8, 3, 1]}
        color="#7c5cff"
      />
      <Lightformer
        intensity={2.6}
        position={[5, -1, 1]}
        rotation-y={-Math.PI / 2}
        scale={[8, 3, 1]}
        color="#38d9ff"
      />
      <Lightformer
        intensity={1.1}
        position={[0, -5, 2]}
        scale={[6, 2, 1]}
        color="#f0d9a8"
      />
    </Environment>
  );
}
