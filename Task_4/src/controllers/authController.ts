import { Request, Response } from 'express';
import { authService } from '../services/authService';

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      res.status(400).json({ status: 400, success: false, error: 'Email and password are required' });
      return;
    }

    const result = await authService.register(email, password, role);
    res.status(201).json({ status: 201, success: true, message: 'User registered successfully', data: result });
  } catch (err: any) {
    res.status(400).json({ status: 400, success: false, error: err.message });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ status: 400, success: false, error: 'Email and password are required' });
      return;
    }

    const result = await authService.login(email, password);
    res.status(200).json({ status: 200, success: true, message: 'Login successful', data: result });
  } catch (err: any) {
    res.status(401).json({ status: 401, success: false, error: 'Authentication failed', message: err.message });
  }
}

export function getProfile(req: Request, res: Response): void {
  res.status(200).json({
    status: 200,
    success: true,
    message: 'Profile retrieved successfully',
    user: req.user
  });
}

export function getAdminDashboard(req: Request, res: Response): void {
  const users = authService.getUsers();
  res.status(200).json({
    status: 200,
    success: true,
    message: 'Welcome to Admin Dashboard (Protected RBAC Endpoint)',
    totalUsers: users.length,
    users
  });
}
