import express, { Request, Response } from 'express';
import { observabilityMiddleware } from './middleware/observability';
import userRoutes from './routes/userRoutes';

export const app = express();
const PORT = process.env.PORT || 3002;

// Middleware Pipeline
app.use(express.json());
app.use(observabilityMiddleware);

// Routes
app.use('/api/users', userRoutes);

// Root Documentation Endpoint listing available routes
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    status: 200,
    success: true,
    message: 'Welcome to Task 3: Observability & Modular Express API Architecture'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` Task 3 Express API running on http://localhost:${PORT}`);
    console.log(` Available Routes:`);
    console.log(`   - GET    /`);
    console.log(`   - GET    /api/users`);
    console.log(`   - GET    /api/users/:id`);
    console.log(`   - POST   /api/users (x-api-key required)`);
    console.log(`   - PUT    /api/users/:id (x-api-key required)`);
    console.log(`   - DELETE /api/users/:id (x-api-key required)`);
    console.log(`=======================================================`);
  });
}
