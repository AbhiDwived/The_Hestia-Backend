import { Response } from 'express';
import { STATUS, HTTP_STATUS } from '@config/constants';

interface ApiResponse<T = any> {
    status: string;
    message?: string;
    data?: T;
    meta?: any;
}

export const sendSuccess = <T>(
    res: Response,
    data: T,
    message?: string,
    statusCode: number = HTTP_STATUS.OK,
    meta?: any
): void => {
    const response: ApiResponse<T> = {
        status: STATUS.SUCCESS,
        ...(message && { message }),
        data,
        ...(meta && { meta }),
    };

    res.status(statusCode).json(response);
};

export const sendError = (
    res: Response,
    message: string,
    statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
    errors?: any
): void => {
    const response: ApiResponse = {
        status: STATUS.ERROR,
        message,
        ...(errors && { errors }),
    };

    res.status(statusCode).json(response);
};

export const sendPaginatedResponse = <T>(
    res: Response,
    data: T[],
    page: number,
    limit: number,
    total: number,
    message?: string
): void => {
    const totalPages = Math.ceil(total / limit);

    const response: ApiResponse<T[]> = {
        status: STATUS.SUCCESS,
        ...(message && { message }),
        data,
        meta: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
        },
    };

    res.status(HTTP_STATUS.OK).json(response);
};
