import '../../../core/network/api_client.dart';

class GiftRepository {
  GiftRepository(this.apiClient);
  final ApiClient apiClient;
  Future<List<dynamic>> gifts() async => (await apiClient.dio.get('/gifts')).data['gifts'];
  Future<void> sendGift({required String roomId, required String giftId, required String receiverId, int quantity = 1}) async => apiClient.dio.post('/gifts/send', data: {'roomId': roomId, 'giftId': giftId, 'receiverId': receiverId, 'quantity': quantity});
}
