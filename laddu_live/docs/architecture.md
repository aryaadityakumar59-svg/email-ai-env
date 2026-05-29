# Laddu Live Production Architecture

## Goals

Laddu Live is designed for 100,000+ registered users and thousands of concurrent room participants by separating stateless APIs, real-time room gateways, persistent MongoDB state, Firebase cloud services, and payment processing.

## High-Level Components

1. **Flutter Android app**: Riverpod-controlled feature modules for auth, room discovery, live rooms, wallet, gifting, notifications, profiles, and reporting.
2. **Express API**: Stateless REST layer secured by Firebase ID token exchange, JWT access tokens, input validation, rate limits, and role-based access control.
3. **Socket.io gateway**: Real-time room events, chat, gifts, moderation, WebRTC signaling, speaker requests, host controls, and presence.
4. **WebRTC media**: Peer connections use Socket.io for signaling and TURN/STUN for NAT traversal. For large rooms, deploy an SFU such as LiveKit, mediasoup, or Janus behind the same room service contract.
5. **MongoDB Atlas**: Persistent user, room, wallet, gift, transaction, payment, report, notification, and audit-log collections with compound indexes.
6. **Firebase**: Authentication providers, FCM push notifications, Storage profile/gift assets, and optional App Check.
7. **Razorpay**: Coin package checkout, payment signature verification, refunds/reconciliation, and host withdrawal workflows.
8. **Admin panel**: Role-protected React console backed by admin REST endpoints.

## Scalability Strategy

- Keep API servers stateless and scale horizontally behind a load balancer.
- Use MongoDB Atlas replica sets and indexes documented in `database-schema.md`.
- Use Redis adapter for Socket.io rooms when running more than one gateway process.
- Move hot leaderboards to Redis sorted sets and persist snapshots to MongoDB.
- Use a media SFU for rooms above 12 active speakers; direct peer mesh is acceptable only for small speaker groups.
- Use queues for notifications, wallet ledger reconciliation, withdrawal review, and analytics ingestion.
- Store every coin movement as an immutable ledger entry and derive wallet balances from transactional updates.

## Security Posture

- Firebase authenticates phone OTP and Google; backend exchanges verified Firebase identities for short-lived JWTs.
- JWT middleware protects user APIs; admin middleware requires admin/moderator roles.
- Express rate limiting protects auth, payment, and reporting routes.
- Razorpay signatures are verified server-side before coins are credited.
- Room events are authorized against room membership and role state.
- Moderation decisions are audit logged.
