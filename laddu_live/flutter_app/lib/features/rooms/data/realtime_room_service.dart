import 'package:socket_io_client/socket_io_client.dart' as io;
import '../../../core/config/app_config.dart';

class RealtimeRoomService {
  RealtimeRoomService(this.token);
  final String token;
  late final io.Socket socket = io.io(AppConfig.socketUrl, io.OptionBuilder().setTransports(['websocket']).setAuth({'token': token}).disableAutoConnect().build());

  void connect() => socket.connect();
  void join(String roomId) => socket.emitWithAck('room:join', {'roomId': roomId});
  void sendChat(String roomId, String message) => socket.emit('room:chat', {'roomId': roomId, 'message': message, 'clientMessageId': DateTime.now().microsecondsSinceEpoch.toString()});
  void requestSpeaker(String roomId) => socket.emit('room:speaker_request', {'roomId': roomId});
  void leave(String roomId) => socket.emit('room:leave', {'roomId': roomId});
  void dispose() => socket.dispose();
}
