import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signAccessToken(user) {
  return jwt.sign({ sub: String(user._id), roles: user.roles || ['user'] }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
    issuer: 'laddu-live'
  });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.jwtSecret, { issuer: 'laddu-live' });
}
