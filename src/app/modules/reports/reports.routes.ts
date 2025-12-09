import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { hotelMiddleware } from '@middlewares/hotel.middleware';

const router = Router();

router.use(authMiddleware);
router.use(hotelMiddleware);

// TODO: Implement reports routes
// router.get('/revenue', getRevenueReport);
// router.get('/occupancy', getOccupancyReport);
// router.get('/bookings', getBookingsReport);
// router.get('/financial', getFinancialReport);

export default router;
