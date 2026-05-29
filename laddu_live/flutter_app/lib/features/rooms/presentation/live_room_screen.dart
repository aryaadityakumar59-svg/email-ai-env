import 'package:flutter/material.dart';

class LiveRoomScreen extends StatefulWidget {
  const LiveRoomScreen({super.key, required this.roomId});
  final String roomId;

  @override
  State<LiveRoomScreen> createState() => _LiveRoomScreenState();
}

class _LiveRoomScreenState extends State<LiveRoomScreen> {
  bool muted = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Live Room'), actions: [IconButton(onPressed: () {}, icon: const Icon(Icons.report))]),
      body: Column(children: [
        Expanded(child: GridView.builder(
          padding: const EdgeInsets.all(16),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 3, mainAxisSpacing: 16, crossAxisSpacing: 16),
          itemCount: 12,
          itemBuilder: (_, index) => CircleAvatar(radius: 36, child: Icon(index == 0 ? Icons.star : Icons.person)),
        )),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(color: Theme.of(context).colorScheme.surfaceContainerHighest, borderRadius: const BorderRadius.vertical(top: Radius.circular(24))),
          child: Row(children: [
            IconButton.filled(onPressed: () => setState(() => muted = !muted), icon: Icon(muted ? Icons.mic_off : Icons.mic)),
            IconButton.outlined(onPressed: () {}, icon: const Icon(Icons.card_giftcard)),
            IconButton.outlined(onPressed: () {}, icon: const Icon(Icons.chat_bubble)),
            const Spacer(),
            FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Leave')),
          ]),
        )
      ]),
    );
  }
}
