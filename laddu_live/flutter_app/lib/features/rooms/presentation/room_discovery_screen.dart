import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../../core/providers/api_provider.dart';
import '../data/room_repository.dart';

final liveRoomsProvider = FutureProvider((ref) => RoomRepository(ref.watch(apiClientProvider)).liveRooms());

class RoomDiscoveryScreen extends ConsumerWidget {
  const RoomDiscoveryScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final rooms = ref.watch(liveRoomsProvider);
    return Scaffold(
      appBar: AppBar(title: const Text('Laddu Live'), actions: [IconButton(onPressed: () => context.push('/wallet'), icon: const Icon(Icons.monetization_on))]),
      floatingActionButton: FloatingActionButton.extended(onPressed: () async {
        await RoomRepository(ref.read(apiClientProvider)).createRoom(title: 'My Laddu Room');
        ref.invalidate(liveRoomsProvider);
      }, icon: const Icon(Icons.mic), label: const Text('Start Room')),
      body: rooms.when(
        data: (items) => ListView.separated(
          padding: const EdgeInsets.all(16),
          itemBuilder: (context, index) {
            final room = items[index];
            return Card(child: ListTile(title: Text(room.title), subtitle: Text('${room.participantCount} listening • ${room.totalGiftsValue} coins'), leading: const CircleAvatar(child: Icon(Icons.graphic_eq)), onTap: () => context.push('/rooms/${room.id}')));
          },
          separatorBuilder: (_, __) => const SizedBox(height: 8),
          itemCount: items.length,
        ),
        error: (error, stackTrace) => Center(child: Text('Unable to load rooms: $error')),
        loading: () => const Center(child: CircularProgressIndicator()),
      ),
    );
  }
}
