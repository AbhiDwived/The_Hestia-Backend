import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { hotelMiddleware } from '@middlewares/hotel.middleware';

const router = Router();

// All routes require authentication and hotel context
router.use(authMiddleware);
router.use(hotelMiddleware);

// TODO: Implement user routes
// router.get('/', getAllUsers);
// router.post('/', createUser);
// router.get('/:id', getUserById);
// router.patch('/:id', updateUser);
// router.delete('/:id', deleteUser);

export default router;
