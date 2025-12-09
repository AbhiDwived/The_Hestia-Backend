import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';
import { HTTP_STATUS } from '@config/constants';

export const validate = (schema: Schema) => {
    return (req: Request, res: Response, next: NextFunction): void => {
        const { error } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            const errors = error.details.map((detail) => ({
                field: detail.path.join('.'),
                message: detail.message,
            }));

            res.status(HTTP_STATUS.BAD_REQUEST).json({
                status: 'error',
                message: 'Validation error',
                errors,
            });
            return;
        }

        next();
    };
};
