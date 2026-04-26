import * as THREE from "three";

/**
 * Сферическая сетка Фибоначчи (два полюса равномерно избегаем вырождения N=1).
 */
export function getFibonacciSpherePoints(count: number, radius: number, target?: Float32Array): Float32Array {
  const n = Math.max(2, count);
  const out = target && target.length === n * 3 ? target : new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i += 1) {
    const y = 1 - (i / (n - 1)) * 2;
    const r0 = Math.sqrt(Math.max(0, 1 - y * y));
    const t = golden * i;
    const x = Math.cos(t) * r0;
    const z = Math.sin(t) * r0;
    out[i * 3] = x * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = z * radius;
  }
  return out;
}

export function getFibonacciUnitDirections(count: number, target?: Float32Array): Float32Array {
  const n = Math.max(2, count);
  const out = target && target.length === n * 3 ? target : new Float32Array(n * 3);
  getFibonacciSpherePoints(n, 1, out);
  for (let i = 0; i < n; i += 1) {
    const v = new THREE.Vector3(out[i * 3], out[i * 3 + 1], out[i * 3 + 2]);
    v.normalize();
    out[i * 3] = v.x;
    out[i * 3 + 1] = v.y;
    out[i * 3 + 2] = v.z;
  }
  return out;
}
