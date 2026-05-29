import { ApiError } from '../utils/errors.js';
import { verifyAccessToken } from '../services/tokenService.js';
import { User } from '../models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new ApiError(401, 'Missing bearer token');
    const payload = verifyAccessToken(token);
    const user = await User.findById(payload.sub);
    if (!user || user.isBanned) throw new ApiError(401, 'Unauthorized');
    req.user = user;
    next();
  } catch (error) {
    next(error.statusCode ? error : new ApiError(401, 'Invalid token'));
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.some((role) => req.user.roles.includes(role))) {
      return next(new ApiError(403, 'Insufficient permissions'));
    }
    next();
  };
}
