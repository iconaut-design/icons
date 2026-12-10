# iconaut-angular

1,799 Iconaut icons in four styles (7,196 icons in all) for Angular. One shape per icon;
line, solid, two-tone and duotone are derived from that same shape by the build, so the four styles
can never drift apart. Neither can this package: it is generated from the very SVGs the Figma
plugin inserts.

**Zero dependencies.** Installing it adds nothing else to your `node_modules`: the only
requirement is the `@angular/core` (>=17) you already have, as a peer dependency.

```bash
npm i iconaut-angular
```

One standalone directive, `IconautIcon`, draws any icon into the `<svg>` it sits on. The icons are
plain, tree-shakeable data: only the ones you import end up in your bundle.

```ts
import { Component } from "@angular/core";
import { IconautIcon, Rocket, RocketSolid, RocketDuo, RocketDuotone } from "iconaut-angular";

@Component({
  selector: "app-launch",
  imports: [IconautIcon],
  template: `
    <svg [iconautIcon]="Rocket"></svg>                      <!-- the 24px fit -->
    <svg [iconautIcon]="Rocket" [size]="16"></svg>          <!-- the REAL 16px fit -->
    <svg [iconautIcon]="Rocket" [size]="18"></svg>          <!-- nearest fit (16) at 18px -->
    <svg [iconautIcon]="Rocket" [strokeWidth]="1.25"></svg>
    <svg [iconautIcon]="RocketDuo" class="text-blue-500" aria-hidden="true"></svg>
  `,
})
export class LaunchComponent {
  protected readonly Rocket = Rocket;
  protected readonly RocketDuo = RocketDuo;
}
```

The directive's host is the `<svg>` itself, so `class`, `style`, `aria-*` and event bindings
go straight on it, with no wrapper element in between. Every icon is also importable on its own:
`iconaut-angular/rocket` and `iconaut-angular/icons/rocket`.

## A real drawing at every size

Most icon libraries ship one drawing and scale it, so a 16px icon is a 24px icon with detail too
fine to read. Iconaut authors **native fits**: each of 16 / 20 / 24 has its own stroke token
and, at 16px, a simplified *compact* drawing that drops repeated or secondary detail rather than
letting it turn to mud.

Pass any other number and the nearest fit renders at that pixel size.

## Two-tone and duotone

`*Duo` icons are the two-tone style: `.secondary` (a 25% tint of the icon's primary plane) under
`.primary` (the line). Style the layers from a global stylesheet, since component styles are
scoped and the drawing is not part of your template:

```css
.brand-icon .secondary { fill: #3b82f6; fill-opacity: 0.2; }
.brand-icon .primary   { stroke: #2563eb; }
```

`*Duotone` icons are fills only: `.secondary` is one shape at 25% and `.primary` is the shape on top
of it at full strength. There is no stroke, so `strokeWidth` has no effect.

## Colour

Everything is `currentColor`, so icons inherit whatever text colour is in scope.

## License

MIT. These are the 1,799 free Iconaut icons: use them in personal and commercial work,
modify them, ship them. The specialised Pro packs are not in this package and are licensed
separately. See <https://iconaut.design/terms>.

Source: <https://github.com/iconaut-design/icons> · Browse: <https://iconaut.design/icons>

---
Generated from the Iconaut source of truth by `scripts/gen-angular.mjs`. Do not hand-edit.
