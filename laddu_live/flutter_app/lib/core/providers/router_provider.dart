import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/presentation/login_screen.dart';
import '../../features/rooms/presentation/room_discovery_screen.dart';
import '../../features/rooms/presentation/live_room_screen.dart';
import '../../features/wallet/presentation/wallet_screen.dart';

final routerProvider = Provider<GoRouter>((ref) => GoRouter(routes: [
  GoRoute(path: '/', builder: (context, state) => const RoomDiscoveryScreen()),
  GoRoute(path: '/login', builder: (context, state) => const LoginScreen()),
  GoRoute(path: '/rooms/:id', builder: (context, state) => LiveRoomScreen(roomId: state.pathParameters['id']!)),
  GoRoute(path: '/wallet', builder: (context, state) => const WalletScreen()),
]));
