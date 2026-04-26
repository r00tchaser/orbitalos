import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { getFibonacciSpherePoints } from "@/components/three/fibonacciSphere";

const CYAN = "#22d3ee";
const R = 1.0;
const DENSE = 1500;
const COARSE = 800;

function getPointCountForViewport() {
  if (typeof globalThis === "undefined" || !("innerWidth" in globalThis)) {
    return DENSE;
  }
  return globalThis.innerWidth < 768 ? COARSE : DENSE;
}

type DotGlobeProps = {
  /** Доп. вращение вокруг Y (рад), из скролла */
  yRotation: number;
};

export function DotGlobe({ yRotation }: DotGlobeProps) {
  const count = getPointCountForViewport();
  const positions = useMemo(() => getFibonacciSpherePoints(count, R), [count]);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [positions]);

  useLayoutEffect(
    () => () => {
      geometry.dispose();
    },
    [geometry]
  );

  return (
    <group rotation-y={yRotation}>
      <points geometry={geometry}>
        <pointsMaterial
          size={0.011}
          color={new THREE.Color(CYAN)}
          sizeAttenuation
          depthWrite={false}
          transparent
          opacity={0.8}
        />
      </points>
    </group>
  );
}
