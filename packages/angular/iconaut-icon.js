// iconaut-angular: the IconautIcon directive. Compiled by scripts/gen-angular.mjs (ngc, partial mode)
// from src/iconaut-icon.ts; do not edit.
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
import { Directive, ElementRef, Input, Renderer2, inject } from '@angular/core';
import * as i0 from "@angular/core";
export class IconautIcon {
    constructor() {
        /** Native fits are 16, 20 and 24, each with its own hand-tuned stroke. Any other value renders
         *  the nearest fit at the requested pixel size. Default 24. */
        this.size = 24;
        /** Override the fit's optical stroke width. No effect on *Solid and *Duotone icons. */
        this.strokeWidth = null;
        this.px = 24;
        this.fit = [[], null];
        this.el = inject(ElementRef);
        this.renderer = inject(Renderer2);
        this.drawn = null;
    }
    ngOnChanges() {
        const n = Number(this.size) || 24;
        const sizes = Object.keys(this.icon.fits).map(Number);
        // an exact native size uses its own fit; anything else uses the nearest one
        const f = sizes.includes(n) ? n : sizes.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
        this.px = n;
        this.fit = this.icon.fits[f];
        if (this.fit[0] === this.drawn)
            return; // a size change within one fit redraws nothing
        const host = this.el.nativeElement;
        while (host.firstChild)
            this.renderer.removeChild(host, host.firstChild);
        this.draw(host, this.fit[0]);
        this.drawn = this.fit[0];
    }
    draw(parent, nodes) {
        for (const [tag, attrs, children] of nodes) {
            const el = this.renderer.createElement(tag, 'svg');
            for (const k of Object.keys(attrs))
                this.renderer.setAttribute(el, k, attrs[k]);
            if (children)
                this.draw(el, children);
            this.renderer.appendChild(parent, el);
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "22.3.2", ngImport: i0, type: IconautIcon, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "22.3.2", type: IconautIcon, isStandalone: true, selector: "svg[iconautIcon]", inputs: { icon: ["iconautIcon", "icon"], size: "size", strokeWidth: "strokeWidth" }, host: { attributes: { "viewBox": "0 0 24 24" }, properties: { "attr.width": "px", "attr.height": "px", "attr.fill": "icon.filled ? 'currentColor' : 'none'", "attr.stroke": "icon.filled ? null : 'currentColor'", "attr.stroke-linecap": "icon.filled ? null : 'round'", "attr.stroke-linejoin": "icon.filled ? null : 'round'", "attr.stroke-width": "icon.filled ? null : (strokeWidth ?? fit[1])" } }, usesOnChanges: true, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "22.3.2", ngImport: i0, type: IconautIcon, decorators: [{
            type: Directive,
            args: [{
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
                }]
        }], propDecorators: { icon: [{
                type: Input,
                args: [{ alias: 'iconautIcon', required: true }]
            }], size: [{
                type: Input
            }], strokeWidth: [{
                type: Input
            }] } });
