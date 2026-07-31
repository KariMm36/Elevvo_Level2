import rateLimit from 'express-rate-limit';

// Bonus: Limit login attempts to a maximum of 5 requests per 15-minute window
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 429,
    success: false,
    error: 'Too Many Requests',
    message: 'Too many login attempts from this IP, please try again after 15 minutes.'
  }
});
