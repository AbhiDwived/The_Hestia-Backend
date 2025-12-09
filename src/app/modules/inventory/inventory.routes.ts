import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { hotelMiddleware } from '@middlewares/hotel.middleware';

const router = Router();

router.use(authMiddleware);
router.use(hotelMiddleware);

// TODO: Implement inventory routes
// router.get('/', getAllInventoryItems);
// router.post('/', createInventoryItem);
// router.get('/:id', getInventoryItemById);
// router.patch('/:id', updateInventoryItem);
// router.delete('/:id', deleteInventoryItem);

export default router;
