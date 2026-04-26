import { useThree } from "@react-three/fiber";
import type { MutableRefObject, RefObject } from "react";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const IO_THRESHOLD = 0.05;

type UseSceneLifecycleOptions = {
  rootRef: RefObject<HTMLElement | null>;
  pausedRef: MutableRefObject<boolean>;
};

/**
 * Intersection (Hero вне viewport) + document.hidden, dispose on unmount.
 * Управляет pausedRef: при паузе сцена не вызывает invalidate (см. FrameDriver).
 */
export function useSceneLifecycle({ rootRef, pausedRef }: UseSceneLifecycleOptions) {
  const { gl, scene, invalidate } = useThree();
  const disposed = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        const visible = e && e.isIntersecting && e.intersectionRatio > IO_THRESHOLD;
        pausedRef.current = !visible;
        if (visible) {
          invalidate();
        }
      },
      { threshold: [0, 0.05, 0.1, 0.2, 0.4, 0.6, 0.8, 1.0] }
    );
    obs.observe(root);
    return () => {
      obs.disconnect();
    };
  }, [invalidate, rootRef, pausedRef]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        pausedRef.current = true;
      } else {
        const root = rootRef.current;
        if (root) {
          const r = root.getBoundingClientRect();
          const inView = r.top < globalThis.innerHeight * 0.95 && r.bottom > globalThis.innerHeight * 0.05;
          pausedRef.current = !inView;
        }
        invalidate();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [invalidate, pausedRef, rootRef]);

  useEffect(() => {
    return () => {
      if (disposed.current) {
        return;
      }
      disposed.current = true;
      const matSeen = new Set<THREE.Material>();
      const geoSeen = new Set<THREE.BufferGeometry>();
      scene.traverse((o) => {
        const obj = o as THREE.Mesh;
        if (obj.geometry) {
          const g = obj.geometry;
          if (!geoSeen.has(g)) {
            geoSeen.add(g);
            g.dispose();
          }
        }
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => {
            if (!matSeen.has(m)) {
              matSeen.add(m);
              m.dispose();
            }
          });
        } else if (obj.material) {
          const m = obj.material;
          if (!matSeen.has(m)) {
            matSeen.add(m);
            m.dispose();
          }
        }
      });
      gl.dispose();
    };
  }, [gl, scene]);
}
