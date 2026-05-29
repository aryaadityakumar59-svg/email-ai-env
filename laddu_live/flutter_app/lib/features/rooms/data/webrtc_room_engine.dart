import 'package:flutter_webrtc/flutter_webrtc.dart';

class WebRtcRoomEngine {
  final Map<String, RTCPeerConnection> peers = {};

  Future<RTCPeerConnection> createPeer(String peerId, MediaStream localStream) async {
    final connection = await createPeerConnection({
      'iceServers': [
        {'urls': 'stun:stun.l.google.com:19302'},
      ]
    });
    for (final track in localStream.getTracks()) {
      await connection.addTrack(track, localStream);
    }
    peers[peerId] = connection;
    return connection;
  }

  Future<MediaStream> openMicrophone() => navigator.mediaDevices.getUserMedia({'audio': true, 'video': false});

  Future<void> close() async {
    for (final peer in peers.values) {
      await peer.close();
    }
    peers.clear();
  }
}
