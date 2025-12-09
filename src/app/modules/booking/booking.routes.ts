import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { hotelMiddleware } from '@middlewares/hotel.middleware';

const router = Router();

router.use(authMiddleware);
router.use(hotelMiddleware);

// TODO: Implement booking routes
// router.get('/', getAllBookings);
// router.post('/', createBooking);
// router.get('/:id', getBookingById);
// router.patch('/:id', updateBooking);
// router.delete('/:id', cancelBooking);
// router.post('/:id/check-in', checkIn);
// router.post('/:id/check-out', checkOut);

export default router;
