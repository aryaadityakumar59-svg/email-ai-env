import mongoose from 'mongoose';

const badgeSchema = new mongoose.Schema({
  code: { type: String, required: true },
  title: { type: String, required: true },
  awardedAt: { type: Date, default: Date.now }
}, { _id: false });

const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true, index: true },
  phoneNumber: { type: String, index: true },
  email: { type: String, lowercase: true, trim: true },
  displayName: { type: String, required: true, trim: true },
  username: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  photoUrl: String,
  bio: { type: String, maxlength: 160 },
  locale: { type: String, default: 'en-IN' },
  roles: { type: [String], default: ['user'], index: true },
  fcmTokens: { type: [String], default: [] },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  badges: { type: [badgeSchema], default: [] },
  followersCount: { type: Number, default: 0 },
  followingCount: { type: Number, default: 0 },
  isBanned: { type: Boolean, default: false, index: true },
  banReason: String,
  lastSeenAt: Date
}, { timestamps: true });

userSchema.index({ displayName: 'text', username: 'text' });

export const User = mongoose.model('User', userSchema);
