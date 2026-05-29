# Laddu Live

Laddu Live is a production-oriented social voice-chat platform inspired by ShareChat, Discord Voice Rooms, and Clubhouse. It combines Flutter, Riverpod, Material 3, Node.js, Express, Socket.io, WebRTC signaling, MongoDB Atlas, Firebase, Razorpay payments, and an admin console.

## Modules

- `flutter_app/` — Android-first Flutter app with OTP/Google auth, rooms, coins, gifts, profiles, notifications, and moderation flows.
- `backend/` — Express API, Socket.io real-time gateway, WebRTC signaling, JWT auth, MongoDB models, Firebase/FCM/Storage hooks, Razorpay verification, admin APIs.
- `admin_panel/` — React admin console for user, room, wallet, gift, report, and analytics operations.
- `docs/` — Architecture, database schema, REST API, sockets/WebRTC, monetization, Firebase, deployment, and Play Store release guides.
- `infra/` — Docker Compose and environment templates for production-style deployment.

## Quick Start

```bash
cd laddu_live/backend
cp .env.example .env
npm install
npm run dev
```

```bash
cd laddu_live/flutter_app
flutter pub get
flutter run --flavor dev
```

```bash
cd laddu_live/admin_panel
npm install
npm run dev
```

See `docs/` for production hardening and release steps.
