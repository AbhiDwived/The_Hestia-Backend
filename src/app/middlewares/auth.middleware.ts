import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '@config/env';
import { HTTP_STATUS } from '@config/constants';
import { AppError } from '@utils/AppError';
import { db } from '@config/database';

interface JwtPayload {
    userId: string;
    email: string;
    role: string;
}

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                role: string;
                hotelIds: string[];
            };
        }
    }
}

export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new AppError('No token provided', HTTP_STATUS.UNAUTHORIZED);
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;

        const [users] = await db.query('SELECT * FROM users WHERE id = ?', [decoded.userId]);
        const user = (users as any[])[0];

        if (!user) {
            throw new AppError('User not found', HTTP_STATUS.UNAUTHORIZED);
        }

        const [hotelUsers] = await db.query('SELECT hotel_id FROM hotel_users WHERE user_id = ?', [user.id]);
        const hotelIds = (hotelUsers as any[]).map((hu) => hu.hotel_id);

        req.user = {
            id: user.id,
            email: user.email,
            role: user.role,
            hotelIds,
        };

        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            next(new AppError('Invalid token', HTTP_STATUS.UNAUTHORIZED));
        } else if (error instanceof jwt.TokenExpiredError) {
            next(new AppError('Token expired', HTTP_STATUS.UNAUTHORIZED));
        } else {
            next(error);
        }
    }
};

export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        if (!req.user) {
            throw new AppError('Unauthorized', HTTP_STATUS.UNAUTHORIZED);
        }

        if (!roles.includes(req.user.role)) {
            throw new AppError(
                'You do not have permission to perform this action',
                HTTP_STATUS.FORBIDDEN
            );
        }

        next();
    };
};
