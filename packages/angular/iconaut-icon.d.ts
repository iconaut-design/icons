import { OnChanges } from '@angular/core';
import * as i0 from "@angular/core";
/** One SVG element of a drawing: tag, attributes, and children (only <g> has any). */
export type IconautNode = readonly [tag: string, attrs: Readonly<Record<string, string>>, children?: readonly IconautNode[]];
/** One icon in one style: its native fits, each a [drawing, optical stroke width] pair. */
export interface IconautIconData {
    readonly name: string;
    /** Solid and duotone are fills only: no stroke attributes, and strokeWidth has no effect. */
    readonly filled: boolean;
    readonly fits: Readonly<Record<number, readonly [readonly IconautNode[], number | null]>>;
}
export declare class IconautIcon implements OnChanges {
    /** The icon to draw, e.g. `Rocket` or `RocketDuo` imported from iconaut-angular. */
    icon: IconautIconData;
    /** Native fits are 16, 20 and 24, each with its own hand-tuned stroke. Any other value renders
     *  the nearest fit at the requested pixel size. Default 24. */
    size: number | string;
    /** Override the fit's optical stroke width. No effect on *Solid and *Duotone icons. */
    strokeWidth: number | null;
    protected px: number;
    protected fit: readonly [readonly IconautNode[], number | null];
    private readonly el;
    private readonly renderer;
    private drawn;
    ngOnChanges(): void;
    private draw;
    static ɵfac: i0.ɵɵFactoryDeclaration<IconautIcon, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<IconautIcon, "svg[iconautIcon]", never, { "icon": { "alias": "iconautIcon"; "required": true; }; "size": { "alias": "size"; "required": false; }; "strokeWidth": { "alias": "strokeWidth"; "required": false; }; }, {}, never, never, true, never>;
}
