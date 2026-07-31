import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import authRoutes from './routes/authRoutes';

export const app = express();
const PORT = process.env.PORT || 3004;

// Threat Mitigation Middleware
app.use(helmet());

const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : ['http://localhost:3000', 'http://localhost:3004'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS Policy: Access denied from this origin.'));
    }
  },
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Root Documentation Endpoint listing available routes
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    status: 200,
    success: true,
    message: 'Welcome to Task 4: Stateless JWT Authentication & Threat Mitigation API',
    availableRoutes: [
      { method: 'GET', path: '/', description: 'API Documentation & Root Welcome' },
      { method: 'POST', path: '/api/auth/register', description: 'Register user with bcrypt password hashing' },
      { method: 'POST', path: '/api/auth/login', description: 'Login user & get JWT token (Max 5 attempts / 15 min window)' },
      { method: 'GET', path: '/api/auth/profile', description: 'Protected endpoint (Requires Bearer JWT token)' },
      { method: 'GET', path: '/api/auth/admin', description: 'Protected RBAC Admin Dashboard (Requires Bearer JWT with ADMIN role)' }
    ]
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` Task 4 Auth API running on http://localhost:${PORT}`);
    console.log(` Available Routes:`);
    console.log(`   - GET  /`);
    console.log(`   - POST /api/auth/register`);
    console.log(`   - POST /api/auth/login (Rate Limited)`);
    console.log(`   - GET  /api/auth/profile (JWT Protected)`);
    console.log(`   - GET  /api/auth/admin (RBAC Admin Protected)`);
    console.log(`=======================================================`);
  });
}
