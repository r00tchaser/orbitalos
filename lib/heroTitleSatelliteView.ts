import type { CSSProperties } from "react";

/**
 * Вьюпорт 3D: ~3×2 от базы 11×10 rem, без zoom в Bounds — только площадь canvas.
 * Явные min() чтобы браузер и R3F ResizeObserver получили конкретные пиксели.
 */
export const HERO_TITLE_SATELLITE_VIEW_STYLE: CSSProperties = {
  width: "min(100%, 66rem)",
  maxWidth: "100%",
  height: "min(60rem, 85vh)",
  minHeight: 200,
  minWidth: 200,
  boxSizing: "border-box"
  // Using maxHeight cap so overflow-y on section is less of an issue
};
