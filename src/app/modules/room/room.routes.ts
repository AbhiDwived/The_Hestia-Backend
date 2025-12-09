import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { hotelMiddleware } from '@middlewares/hotel.middleware';

const router = Router();

router.use(authMiddleware);
router.use(hotelMiddleware);

// TODO: Implement room routes
// router.get('/', getAllRooms);
// router.post('/', createRoom);
// router.get('/:id', getRoomById);
// router.patch('/:id', updateRoom);
// router.delete('/:id', deleteRoom);
// router.get('/available', getAvailableRooms);

export default router;
