# iconaut-astro

1,799 Iconaut icons (7,196 components) as Astro components. One shape per icon; line,
solid, two-tone and duotone are derived from that same shape by the build, so the four styles can
never drift apart. Neither can these components: they are generated from the very SVGs the Figma
plugin inserts.

They render to plain `<svg>` at build time, with **no client JavaScript**.

**Zero dependencies.** Installing it adds nothing else to your `node_modules`: the only
requirement is the `astro` (>=4) you already have, as a peer dependency.

```bash
npm i iconaut-astro
```

```astro
---
import { Rocket, RocketSolid, RocketDuo, RocketDuotone } from "iconaut-astro";
---

<Rocket />                    <!-- the 24px fit -->
<Rocket size={16} />          <!-- the REAL 16px fit, not the 24px drawing scaled down -->
<Rocket size={18} />          <!-- nearest fit (16) rendered at 18px -->
<Rocket strokeWidth={1.25} />
<Rocket class="text-blue-500" />
```

Every icon is also importable on its own, which keeps the dev server from loading the whole index:

```astro
---
import Rocket from "iconaut-astro/rocket";
import RocketDuo from "iconaut-astro/rocket-duo";
---
```

Attributes you put on a component (`class`, `style`, `aria-*`, `data-*`) are forwarded to the
root `<svg>`.

## A real drawing at every size

Most icon libraries ship one drawing and scale it, so a 16px icon is a 24px icon with detail too
fine to read. Iconaut authors **native fits**: each of 16 / 20 / 24 has its own stroke token
and, at 16px, a simplified *compact* drawing that drops repeated or secondary detail rather than
letting it turn to mud.

Pass any other number and the nearest fit renders at that pixel size.

## Two-tone and duotone

`*Duo` components are the two-tone style: `.secondary` (a 25% tint of the icon's primary plane)
under `.primary` (the line):

```astro
<RocketDuo class="[&_.secondary]:fill-blue-500/20 [&_.primary]:stroke-blue-600" />
```

`*Duotone` components are fills only: `.secondary` is one shape at 25% and `.primary` is the shape
on top of it at full strength. There is no stroke, so `strokeWidth` has no effect.

## Colour

Everything is `currentColor`, so icons inherit whatever text colour is in scope.

## License

MIT. These are the 1,799 free Iconaut icons: use them in personal and commercial work,
modify them, ship them. The specialised Pro packs are not in this package and are licensed
separately. See <https://iconaut.design/terms>.

Source: <https://github.com/iconaut-design/icons> · Browse: <https://iconaut.design/icons>

---
Generated from the Iconaut source of truth by `scripts/gen-astro.mjs`. Do not hand-edit.
