class LadduUser {
  const LadduUser({required this.id, required this.displayName, this.username, this.photoUrl, this.level = 1});

  final String id;
  final String displayName;
  final String? username;
  final String? photoUrl;
  final int level;

  factory LadduUser.fromJson(Map<String, dynamic> json) => LadduUser(
    id: json['_id'] ?? json['id'],
    displayName: json['displayName'] ?? 'Laddu User',
    username: json['username'],
    photoUrl: json['photoUrl'],
    level: json['level'] ?? 1,
  );
}
