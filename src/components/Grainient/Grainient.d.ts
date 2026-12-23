import type { CSSProperties, HTMLAttributes } from "react";

/** Props of the React Bits <Grainient /> component (JS + CSS variant). */
export interface GrainientProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  /** 2–8 colors, base → highlight. Use your page background as the first color. */
  colors?: string[];
  type?: "linear" | "radial";
  /** Direction of a linear gradient in degrees (0 = bottom→top, 90 = left→right). */
  angle?: number;
  /** How many times the colors repeat back and forth (1–8). */
  bands?: number;
  /** 0 = crisp edges, 1 = smooth. */
  softness?: number;
  /** How much the gradient bends into waves (0–3). */
  flow?: number;
  /** Size of the waves (0.25–3). */
  scale?: number;
  /** Speed of the drifting waves. 0 holds them still. */
  speed?: number;
  /** Satin shading on the folds (0–1). */
  silk?: number;
  /** Strength of the film grain (0–0.5). */
  grainAmount?: number;
  /** Size of the grain in pixels (0.5–4). */
  grainSize?: number;
  /** Shifts the grain every frame like film. */
  grainAnimated?: boolean;
  contrast?: number;
  saturation?: number;
  /** Picks a different pattern of waves. */
  variation?: number;
  /** Cursor drags the colors around like paint. */
  interactive?: boolean;
  /** How far the cursor drags the colors (0–2). */
  stir?: number;
  /** Clicking twists the colors into a swirl. */
  clickSwirl?: boolean;
  /** Blooms the colors out from the middle on mount. */
  intro?: boolean;
  lightMode?: boolean;
  /** Maximum device pixel ratio (capped at 2). */
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare const Grainient: (props: GrainientProps) => JSX.Element;
export default Grainient;
