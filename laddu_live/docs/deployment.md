# Production Deployment Guide

## Backend

1. Create MongoDB Atlas cluster with private networking where possible.
2. Create Firebase project, enable Phone and Google auth, FCM, Storage, and App Check.
3. Create Razorpay live account and configure webhook secrets.
4. Provision Redis for Socket.io adapter, rate limiting, and leaderboards.
5. Deploy `backend/` as stateless containers on Kubernetes, ECS, Cloud Run, or VM autoscaling.
6. Configure environment variables from `.env.example` using a secret manager.
7. Run at least two API replicas and two Socket.io replicas. Enable sticky sessions or Socket.io Redis adapter.
8. Put HTTPS load balancer and WAF in front of APIs.
9. Enable structured logs, traces, uptime checks, and payment reconciliation alerts.

## Media

- Start with WebRTC peer mesh for MVP and rooms with fewer than 12 speakers.
- Deploy TURN with coturn.
- For 100,000+ user scale, add an SFU cluster such as LiveKit/mediasoup/Janus and integrate via the room signaling service.

## Database Operations

- Enable continuous backups and point-in-time restore.
- Apply indexes from `database-schema.md` before launch.
- Archive old chat and notification records to cold storage.

## Admin Panel

- Build static assets and host behind Firebase Hosting, CloudFront, or Nginx.
- Restrict admin routes to users with `admin` or `moderator` roles.
- Require MFA for admin Firebase accounts.
