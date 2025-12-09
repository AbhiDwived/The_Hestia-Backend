import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '@config/env';

/**
 * Hash password using bcrypt
 */
export const hashPassword = async (password: string): Promise<string> => {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
};

/**
 * Compare password with hashed password
 */
export const comparePassword = async (
    password: string,
    hashedPassword: string
): Promise<boolean> => {
    return bcrypt.compare(password, hashedPassword);
};

/**
 * Generate JWT token
 */
export const generateToken = (payload: object, expiresIn?: string): string => {
    return jwt.sign(payload, config.jwtSecret, {
        expiresIn: expiresIn || config.jwtExpiresIn,
    } as jwt.SignOptions);
};

/**
 * Generate refresh token
 */
export const generateRefreshToken = (payload: object): string => {
    return jwt.sign(payload, config.jwtRefreshSecret, {
        expiresIn: config.jwtRefreshExpiresIn,
    } as jwt.SignOptions);
};

/**
 * Verify JWT token
 */
export const verifyToken = (token: string): any => {
    return jwt.verify(token, config.jwtSecret);
};

/**
 * Verify refresh token
 */
export const verifyRefreshToken = (token: string): any => {
    return jwt.verify(token, config.jwtRefreshSecret);
};
