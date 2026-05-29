import 'user.dart';

class VoiceRoom {
  const VoiceRoom({required this.id, required this.title, required this.status, required this.host, this.participantCount = 0, this.totalGiftsValue = 0});
  final String id;
  final String title;
  final String status;
  final LadduUser host;
  final int participantCount;
  final int totalGiftsValue;

  factory VoiceRoom.fromJson(Map<String, dynamic> json) => VoiceRoom(
    id: json['_id'] ?? json['id'],
    title: json['title'],
    status: json['status'],
    host: LadduUser.fromJson(json['hostId'] is Map ? json['hostId'] : {'_id': json['hostId'], 'displayName': 'Host'}),
    participantCount: json['participantCount'] ?? 0,
    totalGiftsValue: json['totalGiftsValue'] ?? 0,
  );
}
