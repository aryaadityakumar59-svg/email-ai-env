import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../network/api_client.dart';
import 'session_provider.dart';

final apiClientProvider = Provider<ApiClient>((ref) => ApiClient(ref.read(sessionProvider.notifier).readToken));
