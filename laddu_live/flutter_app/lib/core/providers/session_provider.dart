import 'package:flutter_riverpod/flutter_riverpod.dart';

class SessionState {
  const SessionState({this.jwt});
  final String? jwt;
  bool get isAuthenticated => jwt != null;
}

class SessionController extends StateNotifier<SessionState> {
  SessionController() : super(const SessionState());
  Future<String?> readToken() async => state.jwt;
  void setToken(String token) => state = SessionState(jwt: token);
  void logout() => state = const SessionState();
}

final sessionProvider = StateNotifierProvider<SessionController, SessionState>((ref) => SessionController());
