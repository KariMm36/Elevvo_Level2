import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const JWT_SECRET = process.env.JWT_SECRET || 'elevvo-super-secret-jwt-key-2026';

export interface UserPayload {
  id: number;
  email: string;
  role: 'USER' | 'ADMIN';
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

// Authenticate JWT Token Middleware
export function authenticateToken(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ status: 401, success: false, error: 'Unauthorized', message: 'Access token missing' });
    return;
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      res.status(403).json({ status: 403, success: false, error: 'Forbidden', message: 'Invalid or expired token' });
      return;
    }
    req.user = decoded as UserPayload;
    next();
  });
}

// Role-Based Access Control (RBAC) Middleware
export function authorizeRole(requiredRole: 'USER' | 'ADMIN') {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ status: 401, success: false, error: 'Unauthorized', message: 'Authentication required' });
      return;
    }

    if (req.user.role !== requiredRole && req.user.role !== 'ADMIN') {
      res.status(403).json({ status: 403, success: false, error: 'Forbidden', message: `Access denied. Requires ${requiredRole} role.` });
      return;
    }

    next();
  };
}
