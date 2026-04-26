import { useFrame } from "@react-three/fiber";
import type { RefObject, MutableRefObject } from "react";
import { useRef } from "react";
import * as THREE from "three";
import { DataLines } from "@/components/three/DataLines";
import { DotGlobe } from "@/components/three/DotGlobe";
import { FrameDriver } from "@/components/three/FrameDriver";
import { Orbits } from "@/components/three/Orbits";
import { Satellites } from "@/components/three/Satellites";
import { useSceneLifecycle } from "@/components/three/useSceneLifecycle";

type HeroWebGLContentProps = {
  rootRef: RefObject<HTMLDivElement | null>;
  pausedRef: MutableRefObject<boolean>;
};

function SceneLifecycleBinder({ rootRef, pausedRef }: HeroWebGLContentProps) {
  useSceneLifecycle({ rootRef, pausedRef });
  return null;
}

function CameraLerp() {
  useFrame((state) => {
    if (document.hidden) {
      return;
    }
    const { camera, mouse } = state;
    const t = new THREE.Vector3(0, 0, 3.2);
    const coarse =
      typeof globalThis !== "undefined" && globalThis.matchMedia?.("(pointer: coarse)").matches;
    if (!coarse) {
      t.x += mouse.x * 0.15;
      t.y += mouse.y * 0.1;
    }
    camera.position.lerp(t, 0.05);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function ScrollRotateGlobe() {
  const g = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!g.current) {
      return;
    }
    const el = document.getElementById("hero");
    if (!el) {
      return;
    }
    const r = el.getBoundingClientRect();
    const h = globalThis.innerHeight;
    const total = h + r.height;
    const vis = 1 - Math.max(0, Math.min(1, (r.top + r.height) / total));
    g.current.rotation.y = vis * Math.PI * 0.3;
  });
  return (
    <group ref={g}>
      <DotGlobe yRotation={0} />
    </group>
  );
}

/**
 * Содержимое Canvas: жизненный цикл, камера, сцена.
 */
export function HeroWebGLContent({ rootRef, pausedRef }: HeroWebGLContentProps) {
  return (
    <>
      <FrameDriver pausedRef={pausedRef} />
      <SceneLifecycleBinder rootRef={rootRef} pausedRef={pausedRef} />
      <CameraLerp />
      <ScrollRotateGlobe />
      <Orbits />
      <Satellites />
      <DataLines />
    </>
  );
}
