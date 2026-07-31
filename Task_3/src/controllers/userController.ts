import { Request, Response } from 'express';
import { userService } from '../services/userService';

export function getUsers(req: Request, res: Response): void {
  const users = userService.getAllUsers();
  res.status(200).json({
    status: 200,
    success: true,
    count: users.length,
    data: users
  });
}

export function getUserById(req: Request, res: Response): void {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ status: 400, success: false, error: 'Invalid user ID' });
    return;
  }

  const user = userService.getUserById(id);
  if (!user) {
    res.status(404).json({ status: 404, success: false, error: 'User not found' });
    return;
  }

  res.status(200).json({ status: 200, success: true, data: user });
}

export function createUser(req: Request, res: Response): void {
  const { name, email, role } = req.body;
  if (!name || !email) {
    res.status(400).json({ status: 400, success: false, error: 'Name and email are required' });
    return;
  }

  const newUser = userService.createUser({ name, email, role });
  res.status(201).json({ status: 201, success: true, message: 'User created successfully', data: newUser });
}

export function updateUser(req: Request, res: Response): void {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ status: 400, success: false, error: 'Invalid user ID' });
    return;
  }

  const updated = userService.updateUser(id, req.body);
  if (!updated) {
    res.status(404).json({ status: 404, success: false, error: 'User not found' });
    return;
  }

  res.status(200).json({ status: 200, success: true, message: 'User updated successfully', data: updated });
}

export function deleteUser(req: Request, res: Response): void {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ status: 400, success: false, error: 'Invalid user ID' });
    return;
  }

  const deleted = userService.deleteUser(id);
  if (!deleted) {
    res.status(404).json({ status: 404, success: false, error: 'User not found' });
    return;
  }

  res.status(200).json({ status: 200, success: true, message: `User ${id} deleted successfully` });
}
