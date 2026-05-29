import '../../../core/models/room.dart';
import '../../../core/network/api_client.dart';

class RoomRepository {
  RoomRepository(this.apiClient);
  final ApiClient apiClient;

  Future<List<VoiceRoom>> liveRooms() async {
    final response = await apiClient.dio.get('/rooms', queryParameters: {'status': 'live'});
    return (response.data['rooms'] as List).map((item) => VoiceRoom.fromJson(item)).toList();
  }

  Future<VoiceRoom> createRoom({required String title, String type = 'public'}) async {
    final response = await apiClient.dio.post('/rooms', data: {'title': title, 'type': type});
    return VoiceRoom.fromJson(response.data['room']);
  }
}
