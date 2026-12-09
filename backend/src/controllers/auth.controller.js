import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { testMongoConnection } from '../config/db.js';
import { User } from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const sanitizeOptionalString = (value, maxLength = 120) => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed.slice(0, maxLength);
};

function signAccessToken(user) {
  if (!env.jwtSecret) {
    throw new AppError('JWT_SECRET is not configured on the server.', 503, 'JWT_NOT_CONFIGURED');
  }

  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

function ensureMongoConnected() {
  if (mongoose.connection.readyState !== 1) {
    throw new AppError(
      'Database connection is unavailable. Verify MongoDB is running.',
      503,
      'DATABASE_UNAVAILABLE'
    );
  }
}

export async function register(req, res, next) {
  try {
    ensureMongoConnected();

    const { email, password, fullName, studentId, phone, department } = req.body || {};

    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      throw new AppError('A valid email address is required.', 400, 'VALIDATION_ERROR');
    }

    if (typeof password !== 'string' || password.length < 8) {
      throw new AppError('Password must be at least 8 characters long.', 400, 'VALIDATION_ERROR');
    }

    const cleanedName = sanitizeOptionalString(fullName, 120);
    if (!cleanedName || cleanedName.length < 2) {
      throw new AppError('Full name must be at least 2 characters.', 400, 'VALIDATION_ERROR');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      throw new AppError('An account with this email already exists.', 409, 'EMAIL_EXISTS');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    // Self-registration always assigns 'student' role
    const user = await User.create({
      email: normalizedEmail,
      passwordHash,
      fullName: cleanedName,
      role: 'student',
      studentId: sanitizeOptionalString(studentId, 40) ?? null,
      phone: sanitizeOptionalString(phone, 30) ?? null,
      department: sanitizeOptionalString(department, 80) ?? null,
    });

    const token = signAccessToken(user);

    res.status(201).json({
      success: true,
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    ensureMongoConnected();

    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      throw new AppError('Email and password are required.', 400, 'VALIDATION_ERROR');
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash');
    if (!user) {
      throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new AppError('Invalid email or password.', 401, 'INVALID_CREDENTIALS');
    }

    if (!user.isActive) {
      throw new AppError(
        'This account has been deactivated. Contact an administrator.',
        403,
        'ACCOUNT_INACTIVE'
      );
    }

    const token = signAccessToken(user);

    res.status(200).json({
      success: true,
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  res.status(200).json({
    success: true,
    user: req.user.profile,
  });
}

export async function updateMyProfile(req, res, next) {
  try {
    ensureMongoConnected();

    const { fullName, studentId, phone, department } = req.body || {};
    const updates = {};

    if (fullName !== undefined) {
      const cleanedName = sanitizeOptionalString(fullName, 120);
      if (!cleanedName || cleanedName.length < 2) {
        throw new AppError('Full name must be at least 2 characters.', 400, 'VALIDATION_ERROR');
      }
      updates.fullName = cleanedName;
    }

    if (studentId !== undefined) {
      updates.studentId = sanitizeOptionalString(studentId, 40);
    }

    if (phone !== undefined) {
      updates.phone = sanitizeOptionalString(phone, 30);
    }

    if (department !== undefined) {
      updates.department = sanitizeOptionalString(department, 80);
    }

    if (Object.keys(updates).length === 0) {
      throw new AppError('No valid profile fields provided for update.', 400, 'VALIDATION_ERROR');
    }

    const updatedUser = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      throw new AppError('User profile not found.', 404, 'USER_NOT_FOUND');
    }

    res.status(200).json({
      success: true,
      user: updatedUser.toSafeObject(),
    });
  } catch (err) {
    next(err);
  }
}

export async function getDatabaseStatus(_req, res, next) {
  try {
    const status = await testMongoConnection();
    res.status(200).json({
      success: true,
      database: status,
    });
  } catch (err) {
    next(err);
  }
}
