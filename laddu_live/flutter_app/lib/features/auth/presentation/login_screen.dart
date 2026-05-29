import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/providers/api_provider.dart';
import '../../../core/providers/session_provider.dart';
import '../data/auth_repository.dart';

class LoginScreen extends ConsumerWidget {
  const LoginScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text('Laddu Live', style: Theme.of(context).textTheme.displayMedium?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 12),
            const Text('Join live voice rooms, send gifts, earn coins, and build your community.'),
            const SizedBox(height: 32),
            FilledButton.icon(
              onPressed: () async {
                final repo = AuthRepository(ref.read(apiClientProvider));
                final token = await repo.signInWithGoogle();
                ref.read(sessionProvider.notifier).setToken(token);
                if (context.mounted) Navigator.of(context).pop();
              },
              icon: const Icon(Icons.login),
              label: const Text('Continue with Google'),
            ),
            const SizedBox(height: 12),
            OutlinedButton.icon(onPressed: () {}, icon: const Icon(Icons.phone_android), label: const Text('Continue with mobile OTP')),
          ]),
        ),
      ),
    );
  }
}
