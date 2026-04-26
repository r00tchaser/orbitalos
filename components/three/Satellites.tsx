import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { getSatellitePosition, SAT_COUNT } from "@/components/three/satTrack";

const CORE = 0.017;
const HALO = 0.02;

/**
 * 6 «спутников» — ядро + аддитивный cyan-гало, без postprocessing.
 */
export function Satellites() {
  const group = useRef<THREE.Group>(null);
  const tmp = useRef(new THREE.Vector3());
  const { geometry: coreG, mat: coreM } = useMemo(() => {
    const g = new THREE.SphereGeometry(CORE, 10, 8);
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffffff) });
    return { geometry: g, mat: m };
  }, []);
  const { geometry: haloG, mat: haloM } = useMemo(() => {
    const g = new THREE.SphereGeometry(HALO, 8, 6);
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x22d3ee),
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    return { geometry: g, mat: m };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!group.current) {
      return;
    }
    for (let i = 0; i < group.current.children.length; i += 1) {
      const satGroup = group.current.children[i] as THREE.Group;
      getSatellitePosition(i, t, tmp.current);
      satGroup.position.copy(tmp.current);
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: SAT_COUNT }).map((_, i) => (
        <group key={i}>
          <mesh geometry={coreG} material={coreM} renderOrder={2} />
          <mesh geometry={haloG} material={haloM} renderOrder={1} scale={1.4} />
        </group>
      ))}
    </group>
  );
}
