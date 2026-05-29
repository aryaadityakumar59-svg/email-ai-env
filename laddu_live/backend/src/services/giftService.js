import mongoose from 'mongoose';
import { Gift } from '../models/Gift.js';
import { GiftEvent } from '../models/GiftEvent.js';
import { Room } from '../models/Room.js';
import { ApiError } from '../utils/errors.js';
import { creditCoins, debitCoins } from './walletService.js';

const HOST_SHARE = 0.5;

export async function sendGift({ senderId, receiverId, roomId, giftId, quantity = 1 }) {
  if (String(senderId) === String(receiverId)) throw new ApiError(400, 'Cannot send gifts to yourself');
  const gift = await Gift.findOne({ _id: giftId, isActive: true });
  if (!gift) throw new ApiError(404, 'Gift not found');
  const room = await Room.findOne({ _id: roomId, status: 'live' });
  if (!room) throw new ApiError(404, 'Live room not found');
  const totalCost = gift.coinPrice * quantity;
  const hostCoins = Math.floor(totalCost * HOST_SHARE);
  const session = await mongoose.startSession();
  return session.withTransaction(async () => {
    await debitCoins({ userId: senderId, amount: totalCost, type: 'gift_sent', metadata: { roomId, giftId, receiverId, quantity }, session });
    await creditCoins({ userId: receiverId, amount: hostCoins, type: 'gift_received', metadata: { roomId, giftId, senderId, quantity }, session });
    const [event] = await GiftEvent.create([{ roomId, giftId, senderId, receiverId, coinValue: totalCost, quantity }], { session });
    await Room.updateOne({ _id: roomId }, { $inc: { totalGiftsValue: totalCost } }, { session });
    return { event, gift, totalCost, hostCoins };
  }).finally(() => session.endSession());
}
