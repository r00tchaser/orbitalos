"use client";

import { useReducedMotion } from "framer-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bounds, Center, useGLTF } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { HERO_TITLE_SATELLITE_GLB } from "@/lib/heroSplineScene";
import { HERO_TITLE_SATELLITE_VIEW_STYLE } from "@/lib/heroTitleSatelliteView";

/** Натуральный fit в сцене; размер на странице — растяжка вьюпорта (см. HeroSatelliteInCorner), не zoom камеры. */
const SAT_X = 0;
const BOUNDS_MARGIN = 1.2;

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

function SatelliteModel({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF(HERO_TITLE_SATELLITE_GLB) as { scene: THREE.Object3D };
  const groupRef = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  useFrame((_, delta) => {
    if (groupRef.current && !reduced) {
      groupRef.current.rotation.y += delta * 0.16;
      invalidate();
    }
  });

  return (
    <group ref={groupRef} position={[SAT_X, 0, 0]}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

function WebGLBlock({ reduced }: { reduced: boolean }) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 3.5, 3]} intensity={1.1} color="#e8f4ff" />
      <directionalLight position={[-3.5, 0.5, -2]} intensity={0.4} color="#7dd3fc" />
      <Suspense fallback={null}>
        <Bounds fit clip margin={BOUNDS_MARGIN}>
          <SatelliteModel reduced={reduced} />
        </Bounds>
      </Suspense>
    </>
  );
}

export default function HeroTitleSatellite() {
  const reduced = useReducedMotion() ?? false;
  const [webgl] = useState(() => isWebGLAvailable());

  if (!webgl) {
    return null;
  }

  return (
    <div
      className="pointer-events-none block min-h-0 min-w-0 max-w-full shrink-0"
      style={HERO_TITLE_SATELLITE_VIEW_STYLE}
      aria-hidden
    >
      <Canvas
        className="!box-border !block !h-full !w-full"
        dpr={[1, 1.5] as [number, number]}
        frameloop="demand"
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 3.5] as [number, number, number], fov: 40, near: 0.1, far: 200 }}
        onCreated={({ gl, scene: sc }) => {
          sc.background = null;
          gl.setClearColor(0, 0);
        }}
      >
        <WebGLBlock reduced={reduced} />
      </Canvas>
    </div>
  );
}
