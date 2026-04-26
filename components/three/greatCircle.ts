import * as THREE from "three";

export function greatCirclePoints(
  a: THREE.Vector3,
  b: THREE.Vector3,
  radius: number,
  segments: number,
  target: THREE.Vector3[] = []
): THREE.Vector3[] {
  const p0 = a.clone().normalize();
  const p1 = b.clone().normalize();
  const axis = new THREE.Vector3().crossVectors(p0, p1);
  target.length = 0;
  if (axis.lengthSq() < 1e-8) {
    for (let i = 0; i <= segments; i += 1) {
      target.push(p0.clone().multiplyScalar(radius));
    }
    return target;
  }
  axis.normalize();
  const angle0 = p0.angleTo(p1);
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const p = p0
      .clone()
      .applyMatrix4(new THREE.Matrix4().makeRotationAxis(axis, angle0 * t))
      .normalize()
      .multiplyScalar(radius);
    target.push(p);
  }
  return target;
}
