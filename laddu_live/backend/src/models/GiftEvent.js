import mongoose from 'mongoose';

const giftEventSchema = new mongoose.Schema({
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true, index: true },
  giftId: { type: mongoose.Schema.Types.ObjectId, ref: 'Gift', required: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  receiverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  coinValue: { type: Number, required: true },
  quantity: { type: Number, default: 1 }
}, { timestamps: { createdAt: true, updatedAt: false } });

giftEventSchema.index({ roomId: 1, coinValue: -1 });
giftEventSchema.index({ receiverId: 1, createdAt: -1 });

export const GiftEvent = mongoose.model('GiftEvent', giftEventSchema);
