import { Router } from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/userController';
import { requireAPIKey } from '../middleware/apiKey';

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', requireAPIKey, createUser);
router.put('/:id', requireAPIKey, updateUser);
router.delete('/:id', requireAPIKey, deleteUser);

export default router;
