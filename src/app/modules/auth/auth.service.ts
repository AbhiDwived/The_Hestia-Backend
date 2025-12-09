import { db } from '@config/database';
import { v4 as uuidv4 } from 'uuid';
import { AppError } from '@utils/AppError';
import { HTTP_STATUS } from '@config/constants';
import { hashPassword, comparePassword, generateToken, generateRefreshToken, verifyRefreshToken } from '@utils/auth';

interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    role?: string;
}

interface LoginData {
    email: string;
    password: string;
}

export const register = async (data: RegisterData) => {
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [data.email]);
    if ((existing as any[]).length > 0) {
        throw new AppError('User with this email already exists', HTTP_STATUS.CONFLICT);
    }

    const hashedPassword = await hashPassword(data.password);
    const userId = uuidv4();

    await db.query(
        'INSERT INTO users (id, email, password, first_name, last_name, phone, role) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [userId, data.email, hashedPassword, data.firstName, data.lastName, data.phone, data.role || 'STAFF']
    );

    const user = { id: userId, email: data.email, firstName: data.firstName, lastName: data.lastName, role: data.role || 'STAFF' };
    const token = generateToken({ userId: user.id, email: user.email, role: user.role });
    const refreshToken = generateRefreshToken({ userId: user.id });

    return { user, token, refreshToken };
};

export const login = async (data: LoginData) => {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [data.email]);
    const user = (users as any[])[0];

    if (!user) {
        throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
    }

    const isPasswordValid = await comparePassword(data.password, user.password);
    if (!isPasswordValid) {
        throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
    }

    const [hotelUsers] = await db.query('SELECT hotel_id FROM hotel_users WHERE user_id = ?', [user.id]);
    const hotelIds = (hotelUsers as any[]).map((hu) => hu.hotel_id);

    const token = generateToken({ userId: user.id, email: user.email, role: user.role });
    const refreshToken = generateRefreshToken({ userId: user.id });

    return {
        user: { id: user.id, email: user.email, firstName: user.first_name, lastName: user.last_name, role: user.role, hotelIds },
        token,
        refreshToken,
    };
};

export const refreshToken = async (refreshToken: string) => {
    try {
        const decoded = verifyRefreshToken(refreshToken);
        const [users] = await db.query('SELECT * FROM users WHERE id = ?', [decoded.userId]);
        const user = (users as any[])[0];

        if (!user) {
            throw new AppError('User not found', HTTP_STATUS.UNAUTHORIZED);
        }

        const newToken = generateToken({ userId: user.id, email: user.email, role: user.role });
        const newRefreshToken = generateRefreshToken({ userId: user.id });

        return { token: newToken, refreshToken: newRefreshToken };
    } catch (error) {
        throw new AppError('Invalid refresh token', HTTP_STATUS.UNAUTHORIZED);
    }
};
