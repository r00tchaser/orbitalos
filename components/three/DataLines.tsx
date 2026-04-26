import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { getFibonacciSpherePoints } from "@/components/three/fibonacciSphere";
import { getSatellitePosition, SAT_COUNT } from "@/components/three/satTrack";
import { greatCirclePoints } from "@/components/three/greatCircle";

const TUBE_R = 0.008;
const TUBE_TUB = 6;
const TUBE_F = 64;
const TUBE_RAD = 1.01;

const vs = /* glsl */ `
varying float vT;
varying vec2 vUv;
void main() {
  vUv = uv;
  vT = uv.x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fs = /* glsl */ `
uniform float uTime;
varying float vT;
varying vec2 vUv;
void main() {
  float t = vT;
  float pack = mod(t * 1.4 - uTime * 0.5, 1.0);
  float g = exp(-pow(pack - 0.1, 2.0) * 55.0);
  vec3 dim = vec3(0.12,0.1,0.2);
  vec3 hi = vec3(0.13,0.83,0.87);
  vec3 col = mix(dim, hi, 0.15 + 0.85 * g);
  gl_FragColor = vec4(col, 0.15 + 0.85 * g);
}
`;

type LineMeshProps = {
  curve: THREE.CatmullRomCurve3;
  material: THREE.ShaderMaterial;
};

function LineMesh({ curve, material }: LineMeshProps) {
  const geometry = useMemo(
    () => new THREE.TubeGeometry(curve, TUBE_F, TUBE_R, TUBE_TUB, false),
    [curve]
  );
  useLayoutEffect(
    () => () => {
      geometry.dispose();
    },
    [geometry]
  );
  return <mesh geometry={geometry} material={material} />;
}

export function DataLines() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: vs,
        fragmentShader: fs,
        transparent: true,
        depthWrite: false
      }),
    []
  );
  const { clock } = useThree();
  const fib = useMemo(() => {
    const n = 180;
    const p = getFibonacciSpherePoints(n, 1);
    const toV = (i: number) => new THREE.Vector3(p[i * 3]!, p[i * 3 + 1]!, p[i * 3 + 2]!);
    const satsAt0: THREE.Vector3[] = Array.from({ length: SAT_COUNT }, () => new THREE.Vector3());
    for (let k = 0; k < SAT_COUNT; k += 1) {
      getSatellitePosition(k, 0, satsAt0[k]!);
    }
    return { toV, satsAt0 };
  }, []);

  const curves = useMemo(() => {
    const { toV, satsAt0 } = fib;
    const pts: [THREE.Vector3, THREE.Vector3][] = [
      [toV(7), toV(110)],
      [toV(3), satsAt0[0]!],
      [satsAt0[1]!, satsAt0[4]!],
      [toV(55), satsAt0[3]!],
      [toV(1), satsAt0[5]!]
    ];
    return pts.map(([a, b]) => {
      const g = greatCirclePoints(a, b, TUBE_RAD, 64);
      return new THREE.CatmullRomCurve3(g, false, "chordal", 0.5);
    });
  }, [fib]);

  useFrame(() => {
    // Three.js ShaderMaterial: update IUniform each frame.
    // eslint-disable-next-line react-hooks/immutability -- Three IUniform, not React state
    mat.uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <group>
      {curves.map((c, k) => (
        <LineMesh key={k} curve={c} material={mat} />
      ))}
    </group>
  );
}
