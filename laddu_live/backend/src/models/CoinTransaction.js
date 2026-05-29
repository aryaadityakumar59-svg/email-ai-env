import mongoose from 'mongoose';

const coinTransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', index: true },
  counterpartyUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, required: true, index: true },
  amount: { type: Number, required: true },
  balanceAfter: { type: Number, required: true },
  referenceId: { type: String, unique: true, sparse: true },
  metadata: { type: Object, default: {} }
}, { timestamps: { createdAt: true, updatedAt: false } });

coinTransactionSchema.index({ userId: 1, createdAt: -1 });
coinTransactionSchema.index({ roomId: 1, createdAt: -1 });

export const CoinTransaction = mongoose.model('CoinTransaction', coinTransactionSchema);
