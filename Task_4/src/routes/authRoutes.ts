import { Router } from 'express';
import { register, login, getProfile, getAdminDashboard } from '../controllers/authController';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware';
import { loginRateLimiter } from '../middleware/rateLimiter';

const router = Router();

// Auth Endpoints
router.post('/register', register);
router.post('/login', loginRateLimiter, login);

// Protected Endpoints
router.get('/profile', authenticateToken, getProfile);
router.get('/admin', authenticateToken, authorizeRole('ADMIN'), getAdminDashboard);

export default router;
