# iconaut_flutter

1,809 Iconaut icons for Flutter in **line, solid, two-tone and duotone**
(7,236 in all). One shape per icon; the four styles are derived from that same shape by the build,
so they can never drift apart. Neither can this package: it is generated from the very SVGs the
Figma plugin inserts.

**Zero dependencies.** Nothing but the Flutter SDK: no `flutter_svg`, no icon font.

```bash
flutter pub add iconaut_flutter
```

```dart
import 'package:iconaut_flutter/iconaut_flutter.dart';

IconautIcon(IconautIcons.rocket)                       // the 24px fit
IconautIcon(IconautIcons.rocket, size: 16)             // the REAL 16px fit
IconautIcon(IconautIcons.rocket, size: 18)             // nearest fit (16) at 18px
IconautIcon(IconautIcons.rocket, strokeWidth: 1.25)
IconautIcon(IconautIcons.rocketDuo, color: Colors.indigo)
IconautIcon(IconautIcons.rocketSolid, semanticLabel: 'Launch')
```

Size and colour default to the ambient `IconTheme`, exactly like Flutter's `Icon`, so icons
pick up the colour of an `AppBar` or a `ListTile` with no extra code.

Names are the icon names in lowerCamelCase, with `Solid`, `Duo` and `Duotone` for the other styles.
The few icons whose name is a Dart keyword take a trailing underscore, as in Flutter's own
`Icons.class_`: `IconautIcons.factory_`, `function_`, `library_` and `type_`.

## Why not an icon font

A font flattens every icon to one filled outline at one design size. These are drawn with a
`CustomPainter`, so the things that make Iconaut what it is survive:

- **A real drawing at every size.** Each of 16 / 20 / 24 has its own stroke token and, at 16px, a
  simplified *compact* drawing. Any other size uses the nearest fit.
- **A stroke you can change.** `strokeWidth` overrides the fit's optical stroke on line and
  two-tone icons.
- **Two layers.** Two-tone icons paint a 25% tint under the line; duotone icons a 25% fill under a
  full one.

Unused icons are tree-shaken out of release builds.

## License

MIT. These are the 1,809 free Iconaut icons: use them in personal and commercial work,
modify them, ship them. The specialised Pro packs are not in this package and are licensed
separately. See <https://iconaut.design/terms>.

Source: <https://github.com/iconaut-design/icons> · Browse: <https://iconaut.design/icons>

---
Generated from the Iconaut source of truth by `scripts/gen-flutter.mjs`. Do not hand-edit.
