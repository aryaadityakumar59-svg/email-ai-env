import express from 'express';
import Joi from 'joi';
import { Gift } from '../models/Gift.js';
import { GiftEvent } from '../models/GiftEvent.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendGift } from '../services/giftService.js';

export const giftRoutes = express.Router();
giftRoutes.use(requireAuth);

giftRoutes.get('/', asyncHandler(async (req, res) => res.json({ gifts: await Gift.find({ isActive: true }).sort({ sortOrder: 1, coinPrice: 1 }) })));

giftRoutes.post('/send', validate(Joi.object({ body: Joi.object({ roomId: Joi.string().required(), giftId: Joi.string().required(), receiverId: Joi.string().required(), quantity: Joi.number().integer().min(1).max(99).default(1) }).required() }).unknown(true)), asyncHandler(async (req, res) => {
  const result = await sendGift({ senderId: req.user._id, ...req.validated.body });
  req.app.get('io')?.to(`room:${req.validated.body.roomId}`).emit('gift:received', result);
  res.status(201).json(result);
}));

giftRoutes.get('/leaderboard', asyncHandler(async (req, res) => {
  const leaderboard = await GiftEvent.aggregate([
    { $match: { roomId: req.query.roomId } },
    { $group: { _id: '$receiverId', coins: { $sum: '$coinValue' }, gifts: { $sum: '$quantity' } } },
    { $sort: { coins: -1 } },
    { $limit: 20 }
  ]);
  res.json({ leaderboard });
}));
