import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { hotelMiddleware } from '@middlewares/hotel.middleware';

const router = Router();

router.use(authMiddleware);
router.use(hotelMiddleware);

// TODO: Implement billing routes
// router.get('/', getAllInvoices);
// router.post('/', createInvoice);
// router.get('/:id', getInvoiceById);
// router.patch('/:id', updateInvoice);
// router.post('/:id/payment', recordPayment);

export default router;
