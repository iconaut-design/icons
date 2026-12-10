// iconaut-angular: the one directive every icon renders through.
//
// Hand-written and tracked. `scripts/gen-angular.mjs` compiles it with ngc in partial mode (the
// format Angular libraries ship, linked by the app's own Angular CLI) into ../iconaut-icon.js and
// its .d.ts. The icons themselves are plain data modules, generated beside it.
//
// WHY A DIRECTIVE ON <svg>. The host element IS the icon's <svg>, so there is no wrapper element
// to style around, and everything an Angular template can put on an <svg> (class, style, aria-*,
// event bindings, [class.x]) lands on the real thing without any forwarding code.
//
// WHY NODES, NOT MARKUP. The drawing is built element by element through Renderer2, from a node
// tree the generator parsed out of the SVG files. Setting innerHTML on an <svg> is not
// implemented by the DOM Angular SSR renders with (domino throws NotYetImplemented), so a markup
// string would break every server-rendered page; Renderer2 works the same in the browser and on
// the server, needs no DomSanitizer bypass, and keeps @angular/core the only peer.
import { Directive, ElementRef, Input, OnChanges, Renderer2, inject } from '@angular/core';

/** One SVG element of a drawing: tag, attributes, and children (only <g> has any). */
export type IconautNode = readonly [tag: string, attrs: Readonly<Record<string, string>>, children?: readonly IconautNode[]];

/** One icon in one style: its native fits, each a [drawing, optical stroke width] pair. */
export interface IconautIconData {
  readonly name: string;
  /** Solid and duotone are fills only: no stroke attributes, and strokeWidth has no effect. */
  readonly filled: boolean;
  readonly fits: Readonly<Record<number, readonly [readonly IconautNode[], number | null]>>;
}

@Directive({
  selector: 'svg[iconautIcon]',
  standalone: true,
  host: {
    'viewBox': '0 0 24 24',
    '[attr.width]': 'px',
    '[attr.height]': 'px',
    '[attr.fill]': "icon.filled ? 'currentColor' : 'none'",
    '[attr.stroke]': "icon.filled ? null : 'currentColor'",
    '[attr.stroke-linecap]': "icon.filled ? null : 'round'",
    '[attr.stroke-linejoin]': "icon.filled ? null : 'round'",
    '[attr.stroke-width]': 'icon.filled ? null : (strokeWidth ?? fit[1])',
  },
})
export class IconautIcon implements OnChanges {
  /** The icon to draw, e.g. `Rocket` or `RocketDuo` imported from iconaut-angular. */
  @Input({ alias: 'iconautIcon', required: true }) icon!: IconautIconData;
  /** Native fits are 16, 20 and 24, each with its own hand-tuned stroke. Any other value renders
   *  the nearest fit at the requested pixel size. Default 24. */
  @Input() size: number | string = 24;
  /** Override the fit's optical stroke width. No effect on *Solid and *Duotone icons. */
  @Input() strokeWidth: number | null = null;

  protected px = 24;
  protected fit: readonly [readonly IconautNode[], number | null] = [[], null];

  private readonly el = inject<ElementRef<SVGSVGElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);
  private drawn: readonly IconautNode[] | null = null;

  ngOnChanges(): void {
    const n = Number(this.size) || 24;
    const sizes = Object.keys(this.icon.fits).map(Number);
    // an exact native size uses its own fit; anything else uses the nearest one
    const f = sizes.includes(n) ? n : sizes.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
    this.px = n;
    this.fit = this.icon.fits[f];
    if (this.fit[0] === this.drawn) return;   // a size change within one fit redraws nothing
    const host = this.el.nativeElement;
    while (host.firstChild) this.renderer.removeChild(host, host.firstChild);
    this.draw(host, this.fit[0]);
    this.drawn = this.fit[0];
  }

  private draw(parent: Element, nodes: readonly IconautNode[]): void {
    for (const [tag, attrs, children] of nodes) {
      const el = this.renderer.createElement(tag, 'svg');
      for (const k of Object.keys(attrs)) this.renderer.setAttribute(el, k, attrs[k]);
      if (children) this.draw(el, children);
      this.renderer.appendChild(parent, el);
    }
  }
}
