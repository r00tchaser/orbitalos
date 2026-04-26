import { useFrame, useThree } from "@react-three/fiber";
import type { MutableRefObject } from "react";

type FrameDriverProps = {
  pausedRef: MutableRefObject<boolean>;
};

/**
 * При frameloop="demand" инициирует кадр, пока сцена активна.
 */
export function FrameDriver({ pausedRef }: FrameDriverProps) {
  const { invalidate } = useThree();
  useFrame(() => {
    if (document.hidden) {
      return;
    }
    if (pausedRef.current) {
      return;
    }
    invalidate();
  });
  return null;
}
