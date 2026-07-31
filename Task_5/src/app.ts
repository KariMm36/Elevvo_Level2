import express, { Request, Response } from 'express';
import ecommerceRoutes from './routes/ecommerceRoutes';

export const app = express();
const PORT = process.env.PORT || 3005;

app.use(express.json());

// Routes
app.use('/api', ecommerceRoutes);

// Root Documentation Endpoint listing available routes
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    status: 200,
    success: true,
    message: 'Welcome to Task 5: Relational Persistence with PostgreSQL & Prisma ORM API',
    availableRoutes: [
      { method: 'GET', path: '/', description: 'API Documentation & Root Welcome' },
      { method: 'GET', path: '/api/products', description: 'Get products (Query params: ?page=1&limit=10&search=Laptop)' },
      { method: 'POST', path: '/api/products', description: 'Create product ({ name, description, price, stock })' },
      { method: 'POST', path: '/api/users', description: 'Create user ({ name, email })' },
      { method: 'POST', path: '/api/checkout', description: 'Atomic $transaction checkout ({ userId, items: [{ productId, quantity }] })' },
      { method: 'GET', path: '/api/users/:userId/orders', description: 'Get user order history with relational nested items' }
    ]
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` Task 5 Prisma API running on http://localhost:${PORT}`);
    console.log(` Available Routes:`);
    console.log(`   - GET  /`);
    console.log(`   - GET  /api/products (?page=1&limit=10&search=keyword)`);
    console.log(`   - POST /api/products`);
    console.log(`   - POST /api/users`);
    console.log(`   - POST /api/checkout (Prisma $transaction Atomic)`);
    console.log(`   - GET  /api/users/:userId/orders`);
    console.log(`=======================================================`);
  });
}
