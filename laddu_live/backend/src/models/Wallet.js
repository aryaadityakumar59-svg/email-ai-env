import mongoose from 'mongoose';

const walletSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  balance: { type: Number, default: 0, min: 0 },
  holdBalance: { type: Number, default: 0, min: 0 },
  lifetimePurchased: { type: Number, default: 0 },
  lifetimeEarned: { type: Number, default: 0 },
  lifetimeSpent: { type: Number, default: 0 },
  lastDailyCheckinAt: Date
}, { timestamps: true });

export const Wallet = mongoose.model('Wallet', walletSchema);
