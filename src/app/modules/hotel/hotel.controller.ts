import { Request, Response, NextFunction } from 'express';
import * as hotelService from './hotel.service';
import { sendSuccess } from '@utils/response';
import { HTTP_STATUS } from '@config/constants';
import { getPagination } from '@utils/helpers';

export const getAllHotels = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { page, limit } = getPagination({
            page: Number(req.query.page),
            limit: Number(req.query.limit),
        });

        const result = await hotelService.getAllHotels(req.user!, page, limit);

        sendSuccess(res, result.hotels, 'Hotels retrieved successfully', HTTP_STATUS.OK, {
            page,
            limit,
            total: result.total,
            totalPages: Math.ceil(result.total / limit),
        });
    } catch (error) {
        next(error);
    }
};

export const getHotelById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const hotel = await hotelService.getHotelById(req.params.id, req.user!);
        sendSuccess(res, hotel, 'Hotel retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const createHotel = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const hotel = await hotelService.createHotel(req.body, req.user!);
        sendSuccess(res, hotel, 'Hotel created successfully', HTTP_STATUS.CREATED);
    } catch (error) {
        next(error);
    }
};

export const updateHotel = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const hotel = await hotelService.updateHotel(req.params.id, req.body, req.user!);
        sendSuccess(res, hotel, 'Hotel updated successfully');
    } catch (error) {
        next(error);
    }
};

export const deleteHotel = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        await hotelService.deleteHotel(req.params.id, req.user!);
        sendSuccess(res, null, 'Hotel deleted successfully', HTTP_STATUS.NO_CONTENT);
    } catch (error) {
        next(error);
    }
};
