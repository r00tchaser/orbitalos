import * as THREE from "three";

/** Совпадает с Orbits.tsx: радиусы и углы Эйлера. */
const R = [1.25, 1.45, 1.7] as const;
const E: [number, number, number][] = [
  [0.2, 0, 0.4],
  [-0.3, 0.4, 0],
  [0.15, -0.2, 0.35]
];
const S = [0.11, 0.08, 0.095, 0.06, 0.1, 0.09] as const;
const P = [0, 1.1, 2.2, 0.5, 1.5, 2.4] as const;
const T = [0, 0, 1, 1, 2, 2] as const;

const quatCache = E.map(
  (e) => new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2]))
);

export const SAT_COUNT = 6;

export function getSatellitePosition(
  i: number,
  timeSec: number,
  out: THREE.Vector3 = new THREE.Vector3()
): THREE.Vector3 {
  const orbitI = T[i] ?? 0;
  const r = R[orbitI];
  const q = quatCache[orbitI];
  const ang = P[i] + timeSec * S[i];
  const v = new THREE.Vector3(r * Math.cos(ang), r * Math.sin(ang), 0);
  v.applyQuaternion(q);
  out.copy(v);
  return out;
}
