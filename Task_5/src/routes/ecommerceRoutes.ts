import { Router } from 'express';
import { getProducts, createProduct, createUser, checkout, getUserOrders } from '../controllers/ecommerceController';

const router = Router();

router.get('/products', getProducts);
router.post('/products', createProduct);
router.post('/users', createUser);
router.post('/checkout', checkout);
router.get('/users/:userId/orders', getUserOrders);

export default router;
