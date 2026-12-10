// Hand-written tests for iconaut_flutter. Run with `flutter test` in packages/flutter after
// `npm run gen:flutter`; scripts/flutter-verify.mjs runs them when Flutter is on PATH.
//
// The geometry itself is compared with the original SVGs by flutter-verify.mjs in Chromium. These
// tests cover what only Flutter can: every path string goes through the real reader and painter,
// and the widget follows IconTheme and the nearest-fit rule.

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:iconaut_flutter/iconaut_flutter.dart';

Widget _host(Widget child) => Directionality(textDirection: TextDirection.ltr, child: child);

void main() {
  test('every icon has the three native fits', () {
    expect(IconautIcons.all, isNotEmpty);
    for (final icon in IconautIcons.all) {
      expect(icon.fits.keys.toSet(), {16, 20, 24}, reason: icon.name);
    }
  });

  test('an exact size uses its fit; any other size uses the nearest (smaller on a tie)', () {
    final home = IconautIcons.home;
    expect(identical(home.fitFor(16), home.fits[16]), isTrue);
    expect(identical(home.fitFor(20), home.fits[20]), isTrue);
    expect(identical(home.fitFor(24), home.fits[24]), isTrue);
    expect(identical(home.fitFor(12), home.fits[16]), isTrue);
    expect(identical(home.fitFor(18), home.fits[16]), isTrue);
    expect(identical(home.fitFor(19), home.fits[20]), isTrue);
    expect(identical(home.fitFor(48), home.fits[24]), isTrue);
  });

  test('each optical stroke width belongs to an actual stroke', () {
    for (final icon in IconautIcons.all) {
      final filledStyle = icon.style == IconautStyle.solid || icon.style == IconautStyle.duotone;
      for (final fit in icon.fits.values) {
        final strokes = fit.shapes.any((shape) => shape.paint == IconautPaint.stroke);
        expect(fit.strokeWidth != null, strokes, reason: '${icon.name} ${icon.style}');
        if (strokes) expect(fit.strokeWidth, greaterThan(0));
        if (filledStyle) expect(strokes, isFalse, reason: '${icon.name} ${icon.style}');
      }
    }
  });

  test('stroked icons and painted brand silhouettes retain their paint roles', () {
    for (final size in [16.0, 20.0, 24.0]) {
      final line = IconautIcons.home.fitFor(size);
      final duo = IconautIcons.homeDuo.fitFor(size);
      expect(line.shapes.any((shape) => shape.paint == IconautPaint.stroke), isTrue);
      expect(duo.shapes.any((shape) => shape.paint == IconautPaint.stroke), isTrue);
      expect(duo.shapes.any((shape) => shape.paint == IconautPaint.tint), isTrue);
      final supabase = IconautIcons.supabase.fitFor(size);
      expect(supabase.shapes.map((shape) => shape.paint), [IconautPaint.fill]);
      final slack = IconautIcons.slackDuo.fitFor(size);
      expect(slack.shapes.map((shape) => shape.paint), [IconautPaint.tint, IconautPaint.fill]);
    }
  });

  testWidgets('every icon paints at every native size and in between', (tester) async {
    for (final size in [16.0, 18.0, 20.0, 24.0]) {
      await tester.pumpWidget(_host(Stack(children: [
        for (final icon in IconautIcons.all) IconautIcon(icon, size: size),
      ])));
      expect(tester.takeException(), isNull, reason: 'size $size');
    }
  });

  testWidgets('size follows the argument, then IconTheme, then 24', (tester) async {
    await tester.pumpWidget(_host(const Center(child: IconautIcon(IconautIcons.rocket))));
    expect(tester.getSize(find.byType(IconautIcon)), const Size(24, 24));

    await tester.pumpWidget(_host(const Center(
      child: IconTheme(data: IconThemeData(size: 20), child: IconautIcon(IconautIcons.rocket)),
    )));
    expect(tester.getSize(find.byType(IconautIcon)), const Size(20, 20));

    await tester.pumpWidget(_host(const Center(
      child: IconTheme(data: IconThemeData(size: 20), child: IconautIcon(IconautIcons.rocket, size: 16)),
    )));
    expect(tester.getSize(find.byType(IconautIcon)), const Size(16, 16));
  });

  testWidgets('a semantic label is announced; without one the icon is excluded', (tester) async {
    final handle = tester.ensureSemantics();
    await tester.pumpWidget(_host(const Center(child: IconautIcon(IconautIcons.rocket, semanticLabel: 'Launch'))));
    expect(find.bySemanticsLabel('Launch'), findsOneWidget);
    await tester.pumpWidget(_host(const Center(child: IconautIcon(IconautIcons.rocket))));
    expect(find.bySemanticsLabel('Launch'), findsNothing);
    handle.dispose();
  });
}
