import 'package:firebase_auth/firebase_auth.dart';
import 'package:google_sign_in/google_sign_in.dart';
import '../../../core/network/api_client.dart';

class AuthRepository {
  AuthRepository(this.apiClient);
  final ApiClient apiClient;

  Future<String> signInWithGoogle() async {
    final googleUser = await GoogleSignIn().signIn();
    final googleAuth = await googleUser!.authentication;
    final credential = GoogleAuthProvider.credential(accessToken: googleAuth.accessToken, idToken: googleAuth.idToken);
    final userCredential = await FirebaseAuth.instance.signInWithCredential(credential);
    return _exchange(await userCredential.user!.getIdToken());
  }

  Future<void> sendOtp({required String phoneNumber, required void Function(String verificationId) onCodeSent}) {
    return FirebaseAuth.instance.verifyPhoneNumber(
      phoneNumber: phoneNumber,
      verificationCompleted: (credential) async => FirebaseAuth.instance.signInWithCredential(credential),
      verificationFailed: (error) => throw error,
      codeSent: (verificationId, forceResendingToken) => onCodeSent(verificationId),
      codeAutoRetrievalTimeout: (_) {},
    );
  }

  Future<String> verifyOtp({required String verificationId, required String smsCode}) async {
    final credential = PhoneAuthProvider.credential(verificationId: verificationId, smsCode: smsCode);
    final userCredential = await FirebaseAuth.instance.signInWithCredential(credential);
    return _exchange(await userCredential.user!.getIdToken());
  }

  Future<String> _exchange(String? idToken) async {
    final response = await apiClient.dio.post('/auth/exchange-firebase-token', data: {'idToken': idToken});
    return response.data['token'];
  }
}
