import { Router } from 'express';
import authRoutes from '@modules/auth/auth.routes';
import hotelRoutes from '@modules/hotel/hotel.routes';
import userRoutes from '@modules/user/user.routes';
import bookingRoutes from '@modules/booking/booking.routes';
import roomRoutes from '@modules/room/room.routes';
import inventoryRoutes from '@modules/inventory/inventory.routes';
import billingRoutes from '@modules/billing/billing.routes';
import reportsRoutes from '@modules/reports/reports.routes';

const router = Router();

// Public routes
router.use('/auth', authRoutes);

// Protected routes (require authentication and hotel context)
router.use('/hotels', hotelRoutes);
router.use('/users', userRoutes);
router.use('/bookings', bookingRoutes);
router.use('/rooms', roomRoutes);
router.use('/inventory', inventoryRoutes);
router.use('/billing', billingRoutes);
router.use('/reports', reportsRoutes);

export default router;
