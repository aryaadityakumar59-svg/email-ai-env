import express from 'express';
import Joi from 'joi';
import { getFirebaseAdmin } from '../config/firebase.js';
import { User } from '../models/User.js';
import { getOrCreateWallet } from '../services/walletService.js';
import { signAccessToken } from '../services/tokenService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validate } from '../middleware/validate.js';
import { requireAuth } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimit.js';

export const authRoutes = express.Router();

authRoutes.post('/exchange-firebase-token', authLimiter, validate(Joi.object({ body: Joi.object({ idToken: Joi.string().required(), fcmToken: Joi.string().optional() }).required() }).unknown(true)), asyncHandler(async (req, res) => {
  const decoded = await getFirebaseAdmin().auth().verifyIdToken(req.validated.body.idToken);
  const update = {
    firebaseUid: decoded.uid,
    phoneNumber: decoded.phone_number,
    email: decoded.email,
    displayName: decoded.name || decoded.phone_number || 'Laddu User',
    photoUrl: decoded.picture
  };
  if (req.validated.body.fcmToken) update.$addToSet = { fcmTokens: req.validated.body.fcmToken };
  const user = await User.findOneAndUpdate({ firebaseUid: decoded.uid }, update, { upsert: true, new: true, setDefaultsOnInsert: true });
  await getOrCreateWallet(user._id);
  res.json({ token: signAccessToken(user), user });
}));

authRoutes.post('/register', requireAuth, validate(Joi.object({ body: Joi.object({ username: Joi.string().alphanum().min(3).max(24).required(), displayName: Joi.string().min(2).max(60).required(), bio: Joi.string().max(160).allow(''), locale: Joi.string().default('en-IN') }).required() }).unknown(true)), asyncHandler(async (req, res) => {
  Object.assign(req.user, req.validated.body);
  await req.user.save();
  res.json({ user: req.user });
}));

authRoutes.get('/me', requireAuth, asyncHandler(async (req, res) => {
  const wallet = await getOrCreateWallet(req.user._id);
  res.json({ user: req.user, wallet });
}));
