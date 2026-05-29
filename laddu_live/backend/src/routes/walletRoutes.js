import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getOrCreateWallet, claimDailyCheckin } from '../services/walletService.js';
import { CoinTransaction } from '../models/CoinTransaction.js';

export const walletRoutes = express.Router();
walletRoutes.use(requireAuth);

walletRoutes.get('/', asyncHandler(async (req, res) => res.json({ wallet: await getOrCreateWallet(req.user._id) })));
walletRoutes.post('/daily-checkin', asyncHandler(async (req, res) => res.json({ wallet: await claimDailyCheckin(req.user._id) })));
walletRoutes.get('/transactions', asyncHandler(async (req, res) => {
  const transactions = await CoinTransaction.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(100);
  res.json({ transactions });
}));
