import Joi from 'joi';

export const createHotelSchema = Joi.object({
    name: Joi.string().required().min(3).max(100),
    email: Joi.string().email().required(),
    phone: Joi.string().required().pattern(/^[0-9]{10}$/),
    address: Joi.object({
        street: Joi.string().required(),
        city: Joi.string().required(),
        state: Joi.string().required(),
        country: Joi.string().required(),
        zipCode: Joi.string().required(),
    }).required(),
    description: Joi.string().optional(),
    amenities: Joi.array().items(Joi.string()).optional(),
    images: Joi.array().items(Joi.string()).optional(),
    settings: Joi.object({
        currency: Joi.string().default('INR'),
        timezone: Joi.string().default('Asia/Kolkata'),
        checkInTime: Joi.string().default('14:00'),
        checkOutTime: Joi.string().default('11:00'),
    }).optional(),
});

export const updateHotelSchema = Joi.object({
    name: Joi.string().min(3).max(100).optional(),
    email: Joi.string().email().optional(),
    phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
    address: Joi.object({
        street: Joi.string(),
        city: Joi.string(),
        state: Joi.string(),
        country: Joi.string(),
        zipCode: Joi.string(),
    }).optional(),
    description: Joi.string().optional(),
    amenities: Joi.array().items(Joi.string()).optional(),
    images: Joi.array().items(Joi.string()).optional(),
    settings: Joi.object({
        currency: Joi.string(),
        timezone: Joi.string(),
        checkInTime: Joi.string(),
        checkOutTime: Joi.string(),
    }).optional(),
    isActive: Joi.boolean().optional(),
});
