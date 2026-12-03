import type { Component } from "svelte";
import type { SVGAttributes } from "svelte/elements";

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  /** Native fits: 16 | 20 | 24, each with its own hand-tuned stroke. Any other value renders
   *  the nearest fit at the requested pixel size. Default 24. */
  size?: number | string;
  /** Override the fit's optical stroke width. No effect on *Solid and *Duotone components. */
  strokeWidth?: number;
}

export type IconComponent = Component<IconProps>;
