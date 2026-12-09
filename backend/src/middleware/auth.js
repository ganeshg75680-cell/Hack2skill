import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { AppError } from './errorHandler.js';

function extractBearerToken(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string') {
    return null;
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return null;
  }

  return token.trim();
}

async function resolveUserFromToken(token) {
  if (!env.jwtSecret) {
    throw new AppError(
      'JWT authentication is not configured. Please set JWT_SECRET.',
      503,
      'JWT_NOT_CONFIGURED'
    );
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch {
    throw new AppError('Invalid or expired authentication token.', 401, 'UNAUTHORIZED');
  }

  const user = await User.findById(decoded.sub);
  if (!user) {
    throw new AppError('User account not found.', 401, 'USER_NOT_FOUND');
  }

  if (!user.isActive) {
    throw new AppError(
      'This account has been deactivated. Contact an administrator.',
      403,
      'ACCOUNT_INACTIVE'
    );
  }

  return {
    id: user._id.toString(),
    email: user.email,
    role: user.role,
    profile: user.toSafeObject(),
  };
}

export async function authenticate(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      throw new AppError('Authorization Bearer token is required.', 401, 'MISSING_TOKEN');
    }

    req.user = await resolveUserFromToken(token);
    next();
  } catch (err) {
    next(err);
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token || !env.jwtSecret) {
      req.user = null;
      return next();
    }

    req.user = await resolveUserFromToken(token);
    return next();
  } catch {
    req.user = null;
    return next();
  }
}

export function requireRole(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new AppError('You do not have permission to perform this action.', 403, 'FORBIDDEN')
      );
    }

    return next();
  };
}

export const requireAdmin = requireRole('admin');
