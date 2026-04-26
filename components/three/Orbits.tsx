import { Line } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

const NEON_V = "#a78bfa";
const R = [1.25, 1.45, 1.7] as const;
const E: [number, number, number][] = [
  [0.2, 0, 0.4],
  [-0.3, 0.4, 0],
  [0.15, -0.2, 0.35]
];

function buildRing(
  r: number,
  euler: [number, number, number],
  segments: number
): THREE.Vector3[] {
  const e = new THREE.Euler(euler[0], euler[1], euler[2]);
  const q = new THREE.Quaternion().setFromEuler(e);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    const v = new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), 0);
    v.applyQuaternion(q);
    pts.push(v);
  }
  return pts;
}

export function Orbits() {
  const lines = useMemo(() => {
    return R.map((r, i) => buildRing(r, E[i] ?? E[0], 128));
  }, []);
  return (
    <group>
      {lines.map((p, k) => (
        <Line
          key={k as number}
          points={p}
          color={NEON_V}
          lineWidth={1}
          opacity={0.5}
          transparent
          depthWrite={false}
        />
      ))}
    </group>
  );
}
