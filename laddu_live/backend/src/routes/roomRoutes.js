import express from 'express';
import Joi from 'joi';
import { Room } from '../models/Room.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/errors.js';

export const roomRoutes = express.Router();
roomRoutes.use(requireAuth);

roomRoutes.get('/', asyncHandler(async (req, res) => {
  const filter = { status: req.query.status || 'live' };
  if (req.query.type) filter.type = req.query.type;
  const rooms = await Room.find(filter).sort({ participantCount: -1, createdAt: -1 }).limit(50).populate('hostId', 'displayName username photoUrl');
  res.json({ rooms });
}));

roomRoutes.post('/', validate(Joi.object({ body: Joi.object({ title: Joi.string().min(3).max(80).required(), description: Joi.string().max(240).allow(''), type: Joi.string().valid('public', 'private', 'scheduled').default('public'), tags: Joi.array().items(Joi.string()).max(8), language: Joi.string().default('hi-IN'), scheduledAt: Joi.date().optional() }).required() }).unknown(true)), asyncHandler(async (req, res) => {
  const body = req.validated.body;
  const room = await Room.create({ ...body, hostId: req.user._id, speakerIds: [req.user._id], startedAt: body.type === 'scheduled' ? undefined : new Date(), status: body.type === 'scheduled' ? 'scheduled' : 'live' });
  res.status(201).json({ room });
}));

roomRoutes.get('/:id', asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id).populate('hostId coHostIds speakerIds', 'displayName username photoUrl level badges');
  if (!room) throw new ApiError(404, 'Room not found');
  res.json({ room });
}));

roomRoutes.post('/:id/join', asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room || room.status !== 'live') throw new ApiError(404, 'Live room not found');
  if (room.bannedUserIds.some((id) => String(id) === String(req.user._id))) throw new ApiError(403, 'You are banned from this room');
  await Room.updateOne({ _id: room._id }, { $inc: { participantCount: 1 } });
  res.json({ roomId: room._id, iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
}));

roomRoutes.post('/:id/leave', asyncHandler(async (req, res) => {
  await Room.updateOne({ _id: req.params.id, participantCount: { $gt: 0 } }, { $inc: { participantCount: -1 } });
  res.status(204).end();
}));

roomRoutes.post('/:id/end', asyncHandler(async (req, res) => {
  const room = await Room.findById(req.params.id);
  if (!room) throw new ApiError(404, 'Room not found');
  if (String(room.hostId) !== String(req.user._id) && !req.user.roles.includes('admin')) throw new ApiError(403, 'Only host can end room');
  room.status = 'ended';
  room.endedAt = new Date();
  await room.save();
  res.json({ room });
}));
