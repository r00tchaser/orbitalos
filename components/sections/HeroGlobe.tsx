"use client";

import { Canvas } from "@react-three/fiber";
import { useState, useRef } from "react";
import * as THREE from "three";
import { HeroWebGLContent } from "@/components/three/HeroWebGLContent";
import { HeroVisualOverlays } from "@/components/ui/HeroVisualOverlays";
import { HeroVisualFallback } from "@/components/ui/HeroVisualFallback";
import { HERO_VISUAL_OUTER } from "@/lib/heroVisualShell";
import type { HeroContent } from "@/types/content";

type HeroGlobeProps = {
  hero: Pick<HeroContent, "hudTelemetry" | "visualCaption">;
};

function isWebGLAvailable() {
  if (typeof document === "undefined") {
    return false;
  }
  const canvas = document.createElement("canvas");
  const opts = {
    alpha: true,
    antialias: true,
    failIfMajorPerformanceCaveat: false,
    powerPreference: "default" as const
  };
  return !!(
    canvas.getContext("webgl2", opts) ||
    canvas.getContext("webgl", opts) ||
    canvas.getContext("experimental-webgl", opts)
  );
}

export default function HeroGlobe({ hero }: HeroGlobeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [webgl] = useState(() => (typeof document === "undefined" ? false : isWebGLAvailable()));

  if (!webgl) {
    return <HeroVisualFallback hero={hero} />;
  }

  return (
    <div ref={rootRef} className={HERO_VISUAL_OUTER} aria-hidden>
      <HeroVisualOverlays
        hero={hero}
        main={
          <div className="absolute inset-0 h-full w-full min-h-0">
            <Canvas
              className="!absolute left-0 top-0 h-full w-full"
              dpr={[1, 1.5] as [number, number]}
              frameloop="demand"
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "default",
                failIfMajorPerformanceCaveat: false
              }}
              camera={{ position: [0, 0, 3.2] as [number, number, number], fov: 40, near: 0.1, far: 200 }}
              onCreated={({ scene, gl }) => {
                scene.background = null;
                gl.setClearColor(0, 0);
                gl.toneMapping = THREE.NoToneMapping;
              }}
            >
              <HeroWebGLContent rootRef={rootRef} pausedRef={pausedRef} />
            </Canvas>
          </div>
        }
      />
    </div>
  );
}
