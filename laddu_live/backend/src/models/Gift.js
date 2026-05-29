import mongoose from 'mongoose';

const giftSchema = new mongoose.Schema({
  name: { type: String, required: true },
  coinPrice: { type: Number, required: true, min: 1 },
  animationUrl: { type: String, required: true },
  thumbnailUrl: String,
  rarity: { type: String, enum: ['common', 'rare', 'epic', 'legendary'], default: 'common' },
  isActive: { type: Boolean, default: true, index: true },
  sortOrder: { type: Number, default: 0 }
}, { timestamps: true });

export const Gift = mongoose.model('Gift', giftSchema);
