import '../../../core/network/api_client.dart';

class WalletRepository {
  WalletRepository(this.apiClient);
  final ApiClient apiClient;

  Future<Map<String, dynamic>> wallet() async => (await apiClient.dio.get('/wallet')).data['wallet'];
  Future<Map<String, dynamic>> dailyCheckin() async => (await apiClient.dio.post('/wallet/daily-checkin')).data['wallet'];
  Future<List<dynamic>> packages() async => (await apiClient.dio.get('/payments/packages')).data['packages'];
}
