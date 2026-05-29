import express from 'express';
import Joi from 'joi';
import { requireAuth } from '../middleware/auth.js';
import { paymentLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { COIN_PACKAGES, createCoinOrder, verifyCoinPayment } from '../services/paymentService.js';
import { Withdrawal } from '../models/Withdrawal.js';

export const paymentRoutes = express.Router();
paymentRoutes.use(requireAuth, paymentLimiter);

paymentRoutes.get('/packages', (req, res) => res.json({ packages: COIN_PACKAGES }));
paymentRoutes.post('/razorpay/order', validate(Joi.object({ body: Joi.object({ packageId: Joi.string().required() }).required() }).unknown(true)), asyncHandler(async (req, res) => res.status(201).json(await createCoinOrder(req.user._id, req.validated.body.packageId))));
paymentRoutes.post('/razorpay/verify', validate(Joi.object({ body: Joi.object({ orderId: Joi.string().required(), paymentId: Joi.string().required(), signature: Joi.string().required() }).required() }).unknown(true)), asyncHandler(async (req, res) => res.json({ payment: await verifyCoinPayment({ userId: req.user._id, ...req.validated.body }) })));
paymentRoutes.post('/withdrawals', validate(Joi.object({ body: Joi.object({ coinsRequested: Joi.number().integer().min(1000).required(), cashAmountPaise: Joi.number().integer().min(100).required() }).required() }).unknown(true)), asyncHandler(async (req, res) => res.status(201).json({ withdrawal: await Withdrawal.create({ userId: req.user._id, ...req.validated.body }) })));
paymentRoutes.get('/withdrawals', asyncHandler(async (req, res) => res.json({ withdrawals: await Withdrawal.find({ userId: req.user._id }).sort({ createdAt: -1 }) })));
