import { Router } from 'express';
import {
  getDatabaseStatus,
  getMe,
  login,
  register,
  updateMyProfile,
} from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/status', getDatabaseStatus);
router.post('/register', register);
router.post('/login', login);
router.get('/me', authenticate, getMe);
router.patch('/profile', authenticate, updateMyProfile);

export default router;
