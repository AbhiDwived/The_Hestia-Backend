import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth.middleware';
import { validate } from '@middlewares/validation.middleware';
import * as hotelController from './hotel.controller';
import { createHotelSchema, updateHotelSchema } from './hotel.validation';

const router = Router();

// All routes require authentication
router.use(authMiddleware);

router
    .route('/')
    .get(hotelController.getAllHotels)
    .post(validate(createHotelSchema), hotelController.createHotel);

router
    .route('/:id')
    .get(hotelController.getHotelById)
    .patch(validate(updateHotelSchema), hotelController.updateHotel)
    .delete(hotelController.deleteHotel);

export default router;
