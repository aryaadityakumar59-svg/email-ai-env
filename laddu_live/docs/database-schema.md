# MongoDB Database Schema

## Collections

### users
Stores Firebase-linked identities, profile, social counters, moderation state, and engagement metadata.

```js
{
  _id, firebaseUid, phoneNumber, email, displayName, username,
  photoUrl, bio, locale, roles: ['user'], level: 1, xp: 0,
  badges: [{ code, title, awardedAt }], followersCount: 0,
  followingCount: 0, isBanned: false, banReason, lastSeenAt,
  createdAt, updatedAt
}
```

Indexes: unique `firebaseUid`, unique sparse `username`, text `displayName username`.

### rooms
Stores public, private, and scheduled room metadata plus active role assignments.

```js
{
  _id, title, description, type: 'public|private|scheduled', status: 'scheduled|live|ended',
  hostId, coHostIds: [], speakerIds: [], mutedUserIds: [], bannedUserIds: [],
  tags: [], language, coverImageUrl, scheduledAt, startedAt, endedAt,
  participantCount: 0, totalGiftsValue: 0, settings: { allowChat, allowSpeakerRequests, maxSpeakers },
  createdAt, updatedAt
}
```

Indexes: `{ status: 1, type: 1, participantCount: -1 }`, `{ hostId: 1, createdAt: -1 }`, text `title description tags`.

### wallets
One wallet per user.

```js
{ _id, userId, balance: 0, lifetimePurchased: 0, lifetimeEarned: 0, lifetimeSpent: 0, holdBalance: 0, createdAt, updatedAt }
```

Indexes: unique `userId`.

### coin_transactions
Immutable coin ledger.

```js
{
  _id, userId, roomId, counterpartyUserId,
  type: 'purchase|gift_sent|gift_received|daily_checkin|withdrawal_hold|withdrawal_paid|admin_adjustment',
  amount, balanceAfter, referenceId, metadata, createdAt
}
```

Indexes: `{ userId: 1, createdAt: -1 }`, `{ roomId: 1, createdAt: -1 }`, unique sparse `referenceId`.

### gifts
Gift catalog.

```js
{ _id, name, coinPrice, animationUrl, thumbnailUrl, rarity, isActive, sortOrder, createdAt, updatedAt }
```

### gift_events
Live gift events and rankings.

```js
{ _id, roomId, giftId, senderId, receiverId, coinValue, quantity, createdAt }
```

Indexes: `{ roomId: 1, coinValue: -1 }`, `{ receiverId: 1, createdAt: -1 }`.

### payments
Razorpay payment lifecycle records.

```js
{ _id, userId, packageId, coins, amountPaise, currency, razorpayOrderId, razorpayPaymentId, status, signatureVerified, createdAt, updatedAt }
```

### withdrawals
Host cash-out requests.

```js
{ _id, userId, coinsRequested, cashAmountPaise, status: 'pending|approved|rejected|paid', payoutRef, reviewedBy, reviewedAt, createdAt, updatedAt }
```

### reports
User-generated safety reports.

```js
{ _id, reporterId, targetUserId, roomId, reason, details, status: 'open|reviewing|resolved|dismissed', resolution, createdAt, updatedAt }
```

### notifications
Push/in-app notifications.

```js
{ _id, userId, type, title, body, data, readAt, createdAt }
```
