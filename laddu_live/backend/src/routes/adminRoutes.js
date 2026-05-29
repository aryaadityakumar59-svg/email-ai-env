import express from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { User } from '../models/User.js';
import { Room } from '../models/Room.js';
import { Gift } from '../models/Gift.js';
import { Report } from '../models/Report.js';
import { Payment } from '../models/Payment.js';

export const adminRoutes = express.Router();
adminRoutes.use(requireAuth, requireRole('admin', 'moderator'));

adminRoutes.get('/dashboard', asyncHandler(async (req, res) => {
  const [users, liveRooms, reports, revenue] = await Promise.all([
    User.countDocuments(), Room.countDocuments({ status: 'live' }), Report.countDocuments({ status: 'open' }), Payment.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, amountPaise: { $sum: '$amountPaise' } } }])
  ]);
  res.json({ users, liveRooms, openReports: reports, revenuePaise: revenue[0]?.amountPaise || 0 });
}));
adminRoutes.get('/users', asyncHandler(async (req, res) => res.json({ users: await User.find().sort({ createdAt: -1 }).limit(100) })));
adminRoutes.patch('/users/:id/ban', asyncHandler(async (req, res) => res.json({ user: await User.findByIdAndUpdate(req.params.id, { isBanned: Boolean(req.body.isBanned), banReason: req.body.banReason }, { new: true }) })));
adminRoutes.get('/rooms/live', asyncHandler(async (req, res) => res.json({ rooms: await Room.find({ status: 'live' }).sort({ participantCount: -1 }).limit(100) })));
adminRoutes.patch('/gifts/:id', asyncHandler(async (req, res) => res.json({ gift: await Gift.findByIdAndUpdate(req.params.id, req.body, { new: true }) })));
adminRoutes.get('/reports', asyncHandler(async (req, res) => res.json({ reports: await Report.find({ status: { $in: ['open', 'reviewing'] } }).sort({ createdAt: 1 }).limit(100) })));
adminRoutes.patch('/reports/:id', asyncHandler(async (req, res) => res.json({ report: await Report.findByIdAndUpdate(req.params.id, { ...req.body, reviewedBy: req.user._id }, { new: true }) })));
adminRoutes.get('/analytics/revenue', asyncHandler(async (req, res) => res.json({ payments: await Payment.find({ status: 'paid' }).sort({ createdAt: -1 }).limit(500) })));
