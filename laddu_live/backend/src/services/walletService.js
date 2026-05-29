import mongoose from 'mongoose';
import { Wallet } from '../models/Wallet.js';
import { CoinTransaction } from '../models/CoinTransaction.js';
import { ApiError } from '../utils/errors.js';

export async function getOrCreateWallet(userId, session = undefined) {
  const existing = await Wallet.findOne({ userId }).session(session);
  if (existing) return existing;
  const [wallet] = await Wallet.create([{ userId, balance: 0 }], { session });
  return wallet;
}

export function isSameUtcDay(left, right) {
  return left?.getUTCFullYear() === right.getUTCFullYear()
    && left?.getUTCMonth() === right.getUTCMonth()
    && left?.getUTCDate() === right.getUTCDate();
}

export async function creditCoins({ userId, amount, type, referenceId, metadata = {}, session }) {
  if (amount <= 0) throw new ApiError(400, 'Credit amount must be positive');
  const wallet = await getOrCreateWallet(userId, session);
  wallet.balance += amount;
  if (['purchase', 'daily_checkin', 'gift_received', 'admin_adjustment'].includes(type)) wallet.lifetimeEarned += amount;
  if (type === 'purchase') wallet.lifetimePurchased += amount;
  await wallet.save({ session });
  await CoinTransaction.create([{ userId, type, amount, balanceAfter: wallet.balance, referenceId, metadata }], { session });
  return wallet;
}

export async function debitCoins({ userId, amount, type, referenceId, metadata = {}, session }) {
  if (amount <= 0) throw new ApiError(400, 'Debit amount must be positive');
  const wallet = await getOrCreateWallet(userId, session);
  if (wallet.balance < amount) throw new ApiError(402, 'Insufficient coin balance');
  wallet.balance -= amount;
  wallet.lifetimeSpent += amount;
  await wallet.save({ session });
  await CoinTransaction.create([{ userId, type, amount: -amount, balanceAfter: wallet.balance, referenceId, metadata }], { session });
  return wallet;
}

export async function claimDailyCheckin(userId, now = new Date()) {
  const session = await mongoose.startSession();
  return session.withTransaction(async () => {
    const wallet = await getOrCreateWallet(userId, session);
    if (isSameUtcDay(wallet.lastDailyCheckinAt, now)) throw new ApiError(409, 'Daily reward already claimed');
    wallet.lastDailyCheckinAt = now;
    wallet.balance += 25;
    wallet.lifetimeEarned += 25;
    await wallet.save({ session });
    await CoinTransaction.create([{ userId, type: 'daily_checkin', amount: 25, balanceAfter: wallet.balance, referenceId: `daily:${userId}:${now.toISOString().slice(0, 10)}` }], { session });
    return wallet;
  }).finally(() => session.endSession());
}
