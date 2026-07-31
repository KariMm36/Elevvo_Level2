import { Request, Response, NextFunction } from 'express';

export function observabilityMiddleware(req: Request, res: Response, next: NextFunction): void {
  const startTime = performance.now();
  const timestamp = new Date().toISOString();
  const { method, originalUrl } = req;

  // Intercept the response finish event to compute execution duration
  res.on('finish', () => {
    const duration = (performance.now() - startTime).toFixed(2);
    const statusCode = res.statusCode;
    console.log(`[OBSERVABILITY] [${timestamp}] ${method} ${originalUrl} | Status: ${statusCode} | Execution Time: ${duration}ms`);
  });

  next();
}
