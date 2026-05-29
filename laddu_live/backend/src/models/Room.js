import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  type: { type: String, enum: ['public', 'private', 'scheduled'], default: 'public', index: true },
  status: { type: String, enum: ['scheduled', 'live', 'ended'], default: 'live', index: true },
  hostId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  coHostIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  speakerIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  mutedUserIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  bannedUserIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  tags: { type: [String], default: [], index: true },
  language: { type: String, default: 'hi-IN', index: true },
  coverImageUrl: String,
  scheduledAt: Date,
  startedAt: Date,
  endedAt: Date,
  participantCount: { type: Number, default: 0 },
  totalGiftsValue: { type: Number, default: 0 },
  settings: {
    allowChat: { type: Boolean, default: true },
    allowSpeakerRequests: { type: Boolean, default: true },
    maxSpeakers: { type: Number, default: 12 }
  }
}, { timestamps: true });

roomSchema.index({ status: 1, type: 1, participantCount: -1 });
roomSchema.index({ title: 'text', description: 'text', tags: 'text' });

export const Room = mongoose.model('Room', roomSchema);
