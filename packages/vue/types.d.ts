import type { DefineComponent, SVGAttributes } from "vue";

export interface IconProps extends SVGAttributes {
  /** Native fits: 16 | 20 | 24, each with its own hand-tuned stroke. Any other value renders
   *  the nearest fit at the requested pixel size. Default 24. */
  size?: number | string;
  /** Override the fit's optical stroke width. No effect on *Solid and *Duotone components. */
  strokeWidth?: number;
}

export type IconComponent = DefineComponent<IconProps>;
