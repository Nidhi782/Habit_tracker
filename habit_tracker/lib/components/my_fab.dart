import 'package:flutter/material.dart';

class MyFloatingActionButton extends StatelessWidget {
  final VoidCallback onPressed; // Accepts a function parameter

  const MyFloatingActionButton({super.key, required this.onPressed});

  @override
  Widget build(BuildContext context) {
    return FloatingActionButton(
      onPressed: onPressed, // Uses the passed function
      backgroundColor: Colors.green,
      child: const Icon(Icons.add, color: Colors.white, ),
    );
  }
}
