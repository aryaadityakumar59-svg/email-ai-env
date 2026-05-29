import 'package:dio/dio.dart';
import '../config/app_config.dart';

class ApiClient {
  ApiClient(this._tokenReader) : dio = Dio(BaseOptions(baseUrl: AppConfig.apiBaseUrl, connectTimeout: const Duration(seconds: 15), receiveTimeout: const Duration(seconds: 20))) {
    dio.interceptors.add(InterceptorsWrapper(onRequest: (options, handler) async {
      final token = await _tokenReader();
      if (token != null) options.headers['Authorization'] = 'Bearer $token';
      handler.next(options);
    }));
  }

  final Future<String?> Function() _tokenReader;
  final Dio dio;
}
