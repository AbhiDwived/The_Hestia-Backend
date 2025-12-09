import { Request, Response, NextFunction } from 'express';
import { HTTP_STATUS } from '@config/constants';
import { AppError } from '@utils/AppError';
import { db } from '@config/database';

declare global {
    namespace Express {
        interface Request {
            hotelId?: string;
        }
    }
}

export const hotelMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Get hotel ID from header, query, or params
        const hotelId =
            req.headers['x-hotel-id'] as string ||
            req.query.hotelId as string ||
            req.params.hotelId;

        if (!hotelId) {
            throw new AppError('Hotel ID is required', HTTP_STATUS.BAD_REQUEST);
        }

        const [hotels] = await db.query('SELECT * FROM hotels WHERE id = ?', [hotelId]);
        const hotel = (hotels as any[])[0];

        if (!hotel) {
            throw new AppError('Hotel not found', HTTP_STATUS.NOT_FOUND);
        }

        // Check if user has access to this hotel
        if (req.user && req.user.role !== 'SUPER_ADMIN') {
            if (!req.user.hotelIds.includes(hotelId)) {
                throw new AppError(
                    'You do not have access to this hotel',
                    HTTP_STATUS.FORBIDDEN
                );
            }
        }

        // Attach hotel ID to request
        req.hotelId = hotelId;

        next();
    } catch (error) {
        next(error);
    }
};
