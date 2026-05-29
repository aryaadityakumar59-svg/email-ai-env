import { Server } from 'socket.io';
import { verifyAccessToken } from '../services/tokenService.js';
import { User } from '../models/User.js';
import { Room } from '../models/Room.js';
import { sendGift } from '../services/giftService.js';

export function createSocketServer(httpServer, corsOrigins = []) {
  const io = new Server(httpServer, { cors: { origin: corsOrigins.length ? corsOrigins : true, credentials: true } });

  io.use(async (socket, next) => {
    try {
      const payload = verifyAccessToken(socket.handshake.auth?.token);
      const user = await User.findById(payload.sub);
      if (!user || user.isBanned) return next(new Error('Unauthorized'));
      socket.user = user;
      next();
    } catch {
      next(new Error('Unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    socket.on('room:join', async ({ roomId }, ack) => {
      const room = await Room.findOne({ _id: roomId, status: 'live' });
      if (!room) return ack?.({ ok: false, error: 'Room not found' });
      socket.join(`room:${roomId}`);
      socket.to(`room:${roomId}`).emit('room:user_joined', publicUser(socket.user, socket.id));
      socket.to(`room:${roomId}`).emit('webrtc:peer_joined', { socketId: socket.id, user: publicUser(socket.user, socket.id) });
      ack?.({ ok: true, roomId, socketId: socket.id });
    });

    socket.on('room:leave', ({ roomId }) => leaveRoom(socket, roomId));
    socket.on('disconnecting', () => [...socket.rooms].filter((room) => room.startsWith('room:')).forEach((room) => leaveRoom(socket, room.slice(5))));

    socket.on('room:chat', ({ roomId, message, clientMessageId }) => {
      io.to(`room:${roomId}`).emit('room:chat', { id: clientMessageId, roomId, message: String(message).slice(0, 500), sender: publicUser(socket.user, socket.id), createdAt: new Date().toISOString() });
    });

    socket.on('room:speaker_request', ({ roomId }) => socket.to(`room:${roomId}`).emit('room:speaker_request', { roomId, user: publicUser(socket.user, socket.id) }));

    socket.on('room:moderate', async ({ roomId, action, targetUserId }, ack) => {
      const room = await Room.findById(roomId);
      const isHost = String(room?.hostId) === String(socket.user._id) || room?.coHostIds.some((id) => String(id) === String(socket.user._id));
      if (!isHost && !socket.user.roles.includes('admin')) return ack?.({ ok: false, error: 'Forbidden' });
      io.to(`room:${roomId}`).emit('room:moderation_applied', { roomId, action, targetUserId, moderatorId: socket.user._id });
      ack?.({ ok: true });
    });

    socket.on('gift:send', async (payload, ack) => {
      try {
        const result = await sendGift({ senderId: socket.user._id, ...payload });
        io.to(`room:${payload.roomId}`).emit('gift:received', result);
        io.to(`room:${payload.roomId}`).emit('leaderboard:update', { roomId: payload.roomId });
        ack?.({ ok: true });
      } catch (error) {
        ack?.({ ok: false, error: error.message });
      }
    });

    for (const eventName of ['webrtc:offer', 'webrtc:answer', 'webrtc:ice_candidate']) {
      socket.on(eventName, ({ targetSocketId, roomId, ...payload }) => {
        socket.to(targetSocketId).emit(eventName, { ...payload, roomId, fromSocketId: socket.id, fromUser: publicUser(socket.user, socket.id) });
      });
    }
  });

  return io;
}

function leaveRoom(socket, roomId) {
  socket.leave(`room:${roomId}`);
  socket.to(`room:${roomId}`).emit('room:user_left', { roomId, userId: socket.user._id, socketId: socket.id });
}

function publicUser(user, socketId) {
  return { id: user._id, socketId, displayName: user.displayName, username: user.username, photoUrl: user.photoUrl, level: user.level, badges: user.badges };
}
