import 'package:flutter/material.dart';
import 'package:iconaut_flutter/iconaut_flutter.dart';

void main() => runApp(const MaterialApp(home: Example()));

class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('iconaut_flutter')),
      body: const Center(
        child: Wrap(
          spacing: 16,
          children: [
            IconautIcon(IconautIcons.rocket),
            IconautIcon(IconautIcons.rocketSolid),
            IconautIcon(IconautIcons.rocketDuo, color: Colors.indigo),
            IconautIcon(IconautIcons.rocketDuotone, color: Colors.indigo),
            IconautIcon(IconautIcons.rocket, size: 16),
          ],
        ),
      ),
    );
  }
}
