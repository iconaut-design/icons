# iconaut-vue

1,809 Iconaut icons (7,236 components) as Vue components. One shape per icon; line, solid,
two-tone and duotone are derived from that same shape by the build, so the four styles can never
drift apart — and neither can these components, which are generated from the very SVGs the Figma
plugin inserts.

**Zero dependencies.** Installing it adds nothing else to your `node_modules`: the only
requirement is the `vue` (>=3.3) you already have, as a peer dependency.

```bash
npm i iconaut-vue
```

```vue
<script setup>
import { Rocket, RocketSolid, RocketDuo, RocketDuotone } from "iconaut-vue";
</script>

<template>
  <Rocket />                    <!-- the 24px fit -->
  <Rocket :size="16" />         <!-- the REAL 16px fit, not the 24px drawing scaled down -->
  <Rocket :size="18" />         <!-- nearest fit (16) rendered at 18px -->
  <Rocket :stroke-width="1.25" />
  <Rocket class="text-blue-500" />
</template>
```

Attributes you put on a component (`class`, `style`, `aria-*`, listeners) are forwarded to the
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

```vue
<RocketDuo class="[&_.secondary]:fill-blue-500/20 [&_.primary]:stroke-blue-600" />
```

`*Duotone` components are fills only: `.secondary` is one shape at 25% and `.primary` is the shape
on top of it at full strength. There is no stroke, so `strokeWidth` has no effect.

## Colour

Everything is `currentColor`, so icons inherit whatever text colour is in scope.

## License

MIT. These are the 1,809 free Iconaut icons: use them in personal and commercial work,
modify them, ship them. The specialised Pro packs are not in this package and are licensed
separately — see <https://iconaut.design/terms>.

Source: <https://github.com/iconaut-design/icons> · Browse: <https://iconaut.design/icons>

---
Generated from the Iconaut source of truth by `scripts/gen-vue.mjs`. Do not hand-edit.
