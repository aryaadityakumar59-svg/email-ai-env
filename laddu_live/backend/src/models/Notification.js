import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  data: { type: Object, default: {} },
  readAt: Date
}, { timestamps: { createdAt: true, updatedAt: false } });

export const Notification = mongoose.model('Notification', notificationSchema);
