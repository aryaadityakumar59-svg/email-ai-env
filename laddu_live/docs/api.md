# REST API Documentation

Base path: `/api/v1`. All authenticated routes require `Authorization: Bearer <jwt>`.

## Auth

- `POST /auth/exchange-firebase-token` — verifies Firebase ID token and returns backend JWT.
- `POST /auth/register` — completes profile creation with username, display name, locale, and optional referral.
- `GET /auth/me` — returns current user, wallet, badges, and ban state.

## Users & Social

- `GET /users/search?q=` — user search.
- `GET /users/:id` — public profile.
- `POST /users/:id/follow` — follow.
- `DELETE /users/:id/follow` — unfollow.
- `GET /users/:id/activity` — activity history.

## Rooms

- `GET /rooms?status=live&type=public` — discover rooms.
- `POST /rooms` — create public/private/scheduled room.
- `GET /rooms/:id` — room details.
- `POST /rooms/:id/join` — join room and mint join token.
- `POST /rooms/:id/leave` — leave room.
- `POST /rooms/:id/end` — host/admin end room.
- `POST /rooms/:id/speaker-requests` — audience requests mic.
- `POST /rooms/:id/moderation` — mute, kick, ban, promote, demote.
- `POST /rooms/:id/reports` — report room/user.

## Wallet, Coins, Gifts

- `GET /wallet` — balance and summary.
- `POST /wallet/daily-checkin` — claim daily reward.
- `GET /wallet/transactions` — ledger.
- `GET /gifts` — active gift catalog.
- `POST /gifts/send` — send gift in a live room.
- `GET /gifts/leaderboard?roomId=` — top gifts/fans.

## Payments & Monetization

- `GET /payments/packages` — coin package list.
- `POST /payments/razorpay/order` — create Razorpay order.
- `POST /payments/razorpay/verify` — verify signature and credit coins.
- `GET /earnings` — host earnings summary.
- `POST /withdrawals` — create withdrawal request.
- `GET /withdrawals` — host withdrawal history.

## Admin

- `GET /admin/dashboard` — KPIs.
- `GET /admin/users` — list/filter users.
- `PATCH /admin/users/:id/ban` — ban/unban user.
- `GET /admin/rooms/live` — monitor live rooms.
- `PATCH /admin/gifts/:id` — update gift catalog.
- `GET /admin/reports` — report queue.
- `PATCH /admin/reports/:id` — resolve report.
- `GET /admin/analytics/revenue` — revenue tracking.
