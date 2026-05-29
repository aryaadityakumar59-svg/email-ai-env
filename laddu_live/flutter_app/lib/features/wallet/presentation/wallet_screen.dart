import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/providers/api_provider.dart';
import '../data/wallet_repository.dart';

final walletProvider = FutureProvider((ref) => WalletRepository(ref.watch(apiClientProvider)).wallet());

class WalletScreen extends ConsumerWidget {
  const WalletScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final wallet = ref.watch(walletProvider);
    return Scaffold(
      appBar: AppBar(title: const Text('Coin Wallet')),
      body: wallet.when(
        data: (data) => Padding(
          padding: const EdgeInsets.all(24),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Text('${data['balance'] ?? 0}', style: Theme.of(context).textTheme.displayLarge),
            const Text('Available coins'),
            const SizedBox(height: 24),
            FilledButton(onPressed: () async { await WalletRepository(ref.read(apiClientProvider)).dailyCheckin(); ref.invalidate(walletProvider); }, child: const Text('Claim daily reward')),
            OutlinedButton(onPressed: () {}, child: const Text('Buy coins with Razorpay')),
          ]),
        ),
        error: (error, stackTrace) => Center(child: Text('$error')),
        loading: () => const Center(child: CircularProgressIndicator()),
      ),
    );
  }
}
