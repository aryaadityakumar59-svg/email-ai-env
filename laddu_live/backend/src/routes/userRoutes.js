import express from 'express';
import { User } from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const userRoutes = express.Router();
userRoutes.use(requireAuth);

userRoutes.get('/search', asyncHandler(async (req, res) => {
  const q = String(req.query.q || '').trim();
  const users = q ? await User.find({ $text: { $search: q }, isBanned: false }).select('displayName username photoUrl level badges').limit(20) : [];
  res.json({ users });
}));

userRoutes.get('/:id', asyncHandler(async (req, res) => res.json({ user: await User.findById(req.params.id).select('-fcmTokens') })));
userRoutes.post('/:id/follow', asyncHandler(async (req, res) => {
  await User.updateOne({ _id: req.params.id }, { $inc: { followersCount: 1 } });
  await User.updateOne({ _id: req.user._id }, { $inc: { followingCount: 1 } });
  res.status(204).end();
}));
userRoutes.delete('/:id/follow', asyncHandler(async (req, res) => {
  await User.updateOne({ _id: req.params.id, followersCount: { $gt: 0 } }, { $inc: { followersCount: -1 } });
  await User.updateOne({ _id: req.user._id, followingCount: { $gt: 0 } }, { $inc: { followingCount: -1 } });
  res.status(204).end();
}));
