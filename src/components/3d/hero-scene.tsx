"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { LiquidSculpture, SculptureLighting } from "./liquid-sculpture";

/**
 * Hero WebGL layer. Loaded through next/dynamic with ssr:false from a
 * client component (Hero) so the server never touches WebGL. The canvas
 * is opaque and matches the hero's base color, which keeps the bloom
 * pass predictable; pointer input arrives via the shared pointer state.
 */
export function HeroScene() {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 38 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ pointerEvents: "none" }}
    >
      <color attach="background" args={["#05060b"]} />
      <SculptureLighting />
      <LiquidSculpture />
      <EffectComposer>
        <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.55} />
      </EffectComposer>
    </Canvas>
  );
}
