# Socket.io and WebRTC Implementation

## Socket Authentication

Clients connect with `io(API_URL, { auth: { token } })`. The server verifies the JWT during the Socket.io handshake and attaches `socket.user`.

## Events

### Client to Server

- `room:join` `{ roomId }`
- `room:leave` `{ roomId }`
- `room:chat` `{ roomId, message, clientMessageId }`
- `room:speaker_request` `{ roomId }`
- `room:moderate` `{ roomId, action, targetUserId }`
- `gift:send` `{ roomId, giftId, receiverId, quantity }`
- `webrtc:offer` `{ roomId, targetSocketId, sdp }`
- `webrtc:answer` `{ roomId, targetSocketId, sdp }`
- `webrtc:ice_candidate` `{ roomId, targetSocketId, candidate }`

### Server to Client

- `room:state`
- `room:user_joined`
- `room:user_left`
- `room:chat`
- `room:speaker_request`
- `room:moderation_applied`
- `gift:received`
- `leaderboard:update`
- `webrtc:peer_joined`
- `webrtc:offer`
- `webrtc:answer`
- `webrtc:ice_candidate`

## WebRTC Production Notes

The included implementation provides signaling for peer connection setup. For small rooms, a host/co-host/speaker mesh can be used with audience users listening through selected streams. For large rooms, use an SFU and keep the same Socket.io event names as the signaling abstraction while replacing peer mesh media routing with SFU publisher/subscriber sessions.

Recommended ICE configuration:

```dart
{
  'iceServers': [
    {'urls': 'stun:stun.l.google.com:19302'},
    {'urls': 'turn:turn.laddu.live:3478', 'username': '<ephemeral>', 'credential': '<ephemeral>'}
  ]
}
```
