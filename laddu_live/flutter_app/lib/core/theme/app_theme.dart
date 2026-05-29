import 'package:flutter/material.dart';

ThemeData buildLadduTheme() {
  final scheme = ColorScheme.fromSeed(seedColor: const Color(0xFFFF8A00), brightness: Brightness.dark);
  return ThemeData(useMaterial3: true, colorScheme: scheme, scaffoldBackgroundColor: const Color(0xFF111018));
}
