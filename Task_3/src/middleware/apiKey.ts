import { Request, Response, NextFunction } from 'express';

const VALID_API_KEY = process.env.API_KEY || 'elevvo-secret-key-123';

export function requireAPIKey(req: Request, res: Response, next: NextFunction): void {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey || apiKey !== VALID_API_KEY) {
    res.status(401).json({
      status: 401,
      success: false,
      error: 'Unauthorized',
      message: 'Invalid or missing x-api-key header'
    });
    return;
  }

  next();
}
