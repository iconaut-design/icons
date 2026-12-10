<p align="center">
  <img src=".github/logo.png" width="96" height="96" alt="Iconaut">
</p>

<h1 align="center">Iconaut icons</h1>

<p align="center"><b>The 3,000+ icon library. Sharp at every size.</b></p>

<p align="center">
  <a href="https://www.npmjs.com/package/iconaut-react"><img src="https://img.shields.io/npm/v/iconaut-react?label=npm&color=1D7FF1&labelColor=1a1d23" alt="npm"></a>
  <a href="https://www.npmjs.com/org/iconaut"><img src="https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Ficonaut-design%2Ficons%2Fmain%2Fdata%2Fdownloads.json&label=downloads&color=1D7FF1&labelColor=1a1d23" alt="npm downloads, all Iconaut packages"></a>
  <a href="LICENSE"><img src="https://img.shields.io/npm/l/iconaut-react?label=license&color=1D7FF1&labelColor=1a1d23" alt="license"></a>
  <a href="https://www.figma.com/community/plugin/1654947060820411920"><img src="https://img.shields.io/badge/Figma-plugin-1D7FF1?logo=figma&logoColor=white&labelColor=1a1d23" alt="Figma plugin"></a>
</p>

1,799 free icons in **line, two-tone, duotone and fill**, drawn on one 24px grid, with a real
drawing at every native size. MIT licensed, with zero dependencies.

**[Browse them](https://iconaut.design/icons)** · [iconaut.design](https://iconaut.design) · for [React](#install),
[Vue](#vue), [Svelte](#svelte), [Angular](#angular), [Astro](#astro), [React Native](#react-native),
[Flutter](#flutter), [AI agents](#ai-coding-agents-mcp), [Figma](#use-it-in-figma) and plain SVG

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/preview-dark.svg">
  <img alt="A row of Iconaut icons in line, two-tone, duotone and fill" src=".github/preview-light.svg" width="100%">
</picture>

## Install

```bash
npm i iconaut-react
```

```jsx
import { Rocket, RocketSolid, RocketDuo, RocketDuotone } from "iconaut-react";

<Rocket />                    // the 24px fit
<Rocket size={16} />          // the REAL 16px drawing, not the 24px one scaled down
<Rocket strokeWidth={1.25} /> // override the fit's optical stroke
<Rocket className="text-blue-500" />
<RocketSolid />               // fill
<RocketDuo />                 // two-tone: a 25% tint under the line
<RocketDuotone />             // duotone: a 25% fill under a full one, no stroke
```

**Zero dependencies.** `iconaut-react`, `iconaut-vue`, `iconaut-svelte`, `iconaut-angular` and
`iconaut-astro` install nothing but themselves: `react` (>=17), `vue` (>=3.3), `svelte` (>=5),
`@angular/core` (>=17) and `astro` (>=4) are peer dependencies, so your app's own copy is used.
The same goes for `@iconaut/react-native` (peers: `react` and `react-native-svg`), `iconaut_flutter` (the
Flutter SDK only) and `@iconaut/mcp` (Node's standard library only).

Or take the SVGs: they are plain files with no wrapper, and every path takes
`currentColor`, so an icon inherits whatever text colour is in scope. Every file is on the
jsDelivr CDN straight from this repository:

```html
<img src="https://cdn.jsdelivr.net/gh/iconaut-design/icons/icons/essential/home/24/line.svg" width="24" height="24" alt="">
```

### shadcn/ui

`iconaut-react/shadcn` exports the icons under the lucide names shadcn/ui components import
(`CheckIcon`, `ChevronDownIcon`, `XIcon`...), and every icon is also an item in the
[shadcn registry directory](https://ui.shadcn.com/docs/directory) as `@iconaut`:

```bash
npx shadcn@latest add @iconaut/rocket
```

### React Native

The same icons as React Native components, drawn with
[react-native-svg](https://github.com/software-mansion/react-native-svg), in Expo and bare
React Native alike:

```bash
npx expo install @iconaut/react-native react-native-svg   # Expo
npm i @iconaut/react-native react-native-svg              # bare React Native
```

```jsx
import Rocket from "@iconaut/react-native/rocket";
import RocketDuo from "@iconaut/react-native/rocket-duo";

<Rocket />                                // the 24px fit, in black
<Rocket size={16} color="#1D7FF1" />      // the real 16px drawing
<RocketDuo secondaryColor="#1D7FF1" secondaryOpacity={0.3} />
```

Import each icon from its own path: Metro doesn't drop unused exports, so importing from the
package root bundles the whole set. Every icon is also at `@iconaut/react-native/icons/rocket`, the
same folder lucide-react-native uses. Set `color`, since React Native has no inherited text
colour and icons default to black. Per-icon paths need Metro's package exports support
(React Native 0.79 / Expo SDK 53 and later).

### Vue

The same free set as Vue 3 render-function components, with the four styles and native fits:

```bash
npm i iconaut-vue
```

```vue
<script setup>
import { Rocket, RocketSolid, RocketDuo, RocketDuotone } from "iconaut-vue";
</script>

<template>
  <Rocket />                        <!-- the 24px fit -->
  <Rocket :size="16" />             <!-- the real 16px drawing -->
  <Rocket :size="18" />             <!-- nearest fit (16) at 18px -->
  <Rocket :stroke-width="1.25" />
  <Rocket class="text-blue-500" />
</template>
```

`vue` (>=3.3) is a peer dependency. Every icon is also at `iconaut-vue/rocket` and
`iconaut-vue/icons/rocket`, for bundlers that prefer per-icon imports.

### Svelte

Svelte 5 components, compiled by your app's own toolchain (the package ships `.svelte` source,
not a precompiled build):

```bash
npm i iconaut-svelte
```

```svelte
<script>
  import { Rocket, RocketSolid, RocketDuo, RocketDuotone } from "iconaut-svelte";
</script>

<Rocket />                  <!-- the 24px fit -->
<Rocket size={16} />        <!-- the real 16px drawing -->
<Rocket strokeWidth={1.25} />
<Rocket class="text-blue-500" />
```

`svelte` (>=5) is a peer dependency. Per-icon paths work the same way:
`iconaut-svelte/rocket` and `iconaut-svelte/icons/rocket`.

### Angular

One standalone directive, `IconautIcon`, on the `<svg>` itself, and every icon as plain,
tree-shakeable data:

```bash
npm i iconaut-angular
```

```ts
import { Component } from "@angular/core";
import { IconautIcon, Rocket, RocketDuo } from "iconaut-angular";

@Component({
  selector: "app-launch",
  imports: [IconautIcon],
  template: `
    <svg [iconautIcon]="Rocket"></svg>                       <!-- the 24px fit -->
    <svg [iconautIcon]="Rocket" [size]="16"></svg>           <!-- the real 16px drawing -->
    <svg [iconautIcon]="Rocket" [strokeWidth]="1.25"></svg>
    <svg [iconautIcon]="RocketDuo" class="text-blue-500"></svg>
  `,
})
export class LaunchComponent {
  protected readonly Rocket = Rocket;
  protected readonly RocketDuo = RocketDuo;
}
```

`@angular/core` (>=17) is the only peer dependency, and it renders under Angular SSR too.

### Astro

Astro components that render to plain `<svg>` at build time, with no client JavaScript:

```bash
npm i iconaut-astro
```

```astro
---
import { Rocket, RocketDuo } from "iconaut-astro";
---

<Rocket />                    <!-- the 24px fit -->
<Rocket size={16} />          <!-- the real 16px drawing -->
<Rocket strokeWidth={1.25} />
<RocketDuo class="text-blue-500" />
```

`astro` (>=4) is a peer dependency. Per-icon paths: `iconaut-astro/rocket` and
`iconaut-astro/icons/rocket`.

### Flutter

The same icons for Flutter, drawn with a `CustomPainter` rather than an icon font, so the stroke
width, the two-tone layers and the per-size drawings survive:

```bash
flutter pub add iconaut_flutter
```

```dart
import 'package:iconaut_flutter/iconaut_flutter.dart';

IconautIcon(IconautIcons.rocket)                      // the 24px fit
IconautIcon(IconautIcons.rocket, size: 16)            // the real 16px drawing
IconautIcon(IconautIcons.rocket, strokeWidth: 1.25)
IconautIcon(IconautIcons.rocketDuo, color: Colors.indigo)
```

Size and colour follow the ambient `IconTheme`, like Flutter's `Icon`. No dependencies beyond the
Flutter SDK.

### AI coding agents (MCP)

An [MCP](https://modelcontextprotocol.io) server lets Claude Code, Cursor and other agents look
an icon up instead of guessing its name. It searches the free set and returns the SVG at the
size you ask for, the `iconaut-react` import and the shadcn/ui command. It runs locally from
data in the package: no account, no API key.

```bash
claude mcp add iconaut -- npx -y @iconaut/mcp
```

Other clients take the same command in their MCP config:

```json
{
  "mcpServers": {
    "iconaut": { "command": "npx", "args": ["-y", "@iconaut/mcp"] }
  }
}
```

[`skills/iconaut-icons/SKILL.md`](skills/iconaut-icons/SKILL.md) is an agent skill to go with
it: when to reach for the tools, which size and style to ask for, and how to use the result in
React, shadcn/ui, React Native or plain SVG. In Claude Code, copy it into `.claude/skills/`.

## Use it in Figma

- **[The free library file](https://www.figma.com/community/file/1687034537485391013)**: every free icon as a Figma component, in line,
  two-tone, duotone and fill, at 16, 20 and 24px, with round and sharp corners. Because each icon is one
  shape, swapping one component for another keeps the colour you set on it.
- **[The plugin](https://www.figma.com/community/plugin/1654947060820411920)**: search by meaning, set the style (line, two-tone, duotone or fill),
  size, stroke and tint before you insert, and browse the Pro packs.

## What is in here

| Path | What |
|------|------|
| `icons/<category>/<name>/<size>/{line,solid,duo,duotone}.svg` | Every icon in its four styles, at its three native fits: `line` is Line, `solid` is Fill, `duo` is Two-tone, `duotone` is Duotone. |
| `data/icons.json` | Names, categories, keywords, and the per-size stroke tokens. |
| `data/downloads.json` | The combined npm download count behind the badge above, refreshed on every release. |
| `packages/react/` | The generated `iconaut-react` package. |
| `packages/vue/` | The generated `iconaut-vue` package: the same icons as Vue 3 components. |
| `packages/svelte/` | The generated `iconaut-svelte` package: the same icons as Svelte 5 components. |
| `packages/angular/` | The generated `iconaut-angular` package: a standalone directive and the icons as data. |
| `packages/astro/` | The generated `iconaut-astro` package: the same icons as Astro components. |
| `packages/flutter/` | The generated `iconaut_flutter` package (pub.dev): the same icons for Flutter. |

## A real drawing at every size

Most icon sets ship one drawing and scale it, so a 16px icon is a 24px icon with detail too
fine to read. These are authored as **native fits**: each of 16 / 20 / 24 has
its own stroke token, and at 16px a simplified *compact* drawing takes over on the icons that
carry fine detail.

| size | tier | stroke |
|---|---|---|
| 16 | compact | 1.25 |
| 20 | default | 1.5 |
| 24 | default | 1.75 |

## One shape per icon

Each icon is one closed vector shape, and all four styles come from it. `line` strokes it;
`solid` (Fill) fills the same shape, so it registers exactly under the line; `duo` (Two-tone)
fills it at 25% and strokes it on top; `duotone` has no stroke at all: a 25% fill with the
same shape on top at full strength. That is also
what makes them swap-safe in Figma: swapping a component keeps the colours you set on it.

## 1,799 free, and the rest

These 1,799 icons, in 28 categories, are free under MIT and stay that way — a
category that shipped free never becomes paid. The library is 3,147 icons in
61 categories; the other 1,348, in the 33 Pro packs, are not
in this repository. They ship in the [Figma plugin](https://www.figma.com/community/plugin/1654947060820411920) and are licensed separately
(see https://iconaut.design/terms).

## Requests and contributions

Icon requests are welcome: [post one in Discussions](https://github.com/iconaut-design/icons/discussions/categories/icon-requests) and say what you need and where
you would use it. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull
request: **this repository is generated**, so a patch to a file here cannot be merged.

## Sponsor

If Iconaut saves you time, [sponsor it on GitHub](https://github.com/sponsors/iconaut-design). Sponsorship pays for new
free icons, redraws, and keeping the React package and the Figma library current.

## License

[MIT](LICENSE). Use them in personal and commercial work, modify them, ship them in a
product. Attribution is appreciated and never required.

---
Generated from the Iconaut source of truth. Do not hand-edit; see CONTRIBUTING.md.
