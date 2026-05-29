# Firebase and Razorpay Integration

## Firebase

- Flutter uses Firebase Auth for phone OTP and Google sign-in.
- Flutter sends Firebase ID token to `/auth/exchange-firebase-token`.
- Backend verifies token using Firebase Admin SDK and issues an app JWT.
- Firebase Storage stores profile photos and gift animation assets.
- FCM tokens are registered on the user profile and used for room reminders, follows, gifts, moderation decisions, and purchase confirmations.

## Razorpay

- Backend creates Razorpay orders only for known coin packages.
- Flutter opens Razorpay checkout using order ID.
- Flutter posts payment ID, order ID, and signature to `/payments/razorpay/verify`.
- Backend verifies HMAC SHA-256 signature before crediting coins.
- Payment verification and wallet credit should be idempotent by `razorpayPaymentId`.
- Razorpay webhooks should reconcile authorized/captured/failed payments.
