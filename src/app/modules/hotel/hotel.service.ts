import { db } from '@config/database';
import { v4 as uuidv4 } from 'uuid';
import { AppError } from '@utils/AppError';
import { HTTP_STATUS, USER_ROLES } from '@config/constants';

interface User {
    id: string;
    role: string;
    hotelIds: string[];
}

interface CreateHotelData {
    name: string;
    email: string;
    phone: string;
    address: any;
    description?: string;
    amenities?: string[];
    images?: string[];
    settings?: any;
}

export const getAllHotels = async (user: User, page: number, limit: number) => {
    const offset = (page - 1) * limit;
    let query = 'SELECT * FROM hotels';
    let countQuery = 'SELECT COUNT(*) as total FROM hotels';
    const params: any[] = [];

    if (user.role !== USER_ROLES.SUPER_ADMIN) {
        query += ' WHERE id IN (?)';
        countQuery += ' WHERE id IN (?)';
        params.push(user.hotelIds);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [hotels] = await db.query(query, params);
    const [countResult] = await db.query(countQuery, user.role !== USER_ROLES.SUPER_ADMIN ? [user.hotelIds] : []);
    const total = (countResult as any[])[0].total;

    return { hotels, total };
};

export const getHotelById = async (id: string, user: User) => {
    const [hotels] = await db.query('SELECT * FROM hotels WHERE id = ?', [id]);
    const hotel = (hotels as any[])[0];

    if (!hotel) {
        throw new AppError('Hotel not found', HTTP_STATUS.NOT_FOUND);
    }

    if (user.role !== USER_ROLES.SUPER_ADMIN && !user.hotelIds.includes(id)) {
        throw new AppError('You do not have access to this hotel', HTTP_STATUS.FORBIDDEN);
    }

    return hotel;
};

export const createHotel = async (data: CreateHotelData, user: User) => {
    if (user.role !== USER_ROLES.SUPER_ADMIN) {
        throw new AppError('Only super admin can create hotels', HTTP_STATUS.FORBIDDEN);
    }

    const hotelId = uuidv4();
    await db.query(
        'INSERT INTO hotels (id, name, email, phone, address, description, amenities, images, settings, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [hotelId, data.name, data.email, data.phone, JSON.stringify(data.address), data.description, JSON.stringify(data.amenities), JSON.stringify(data.images), JSON.stringify(data.settings), user.id]
    );

    const [hotels] = await db.query('SELECT * FROM hotels WHERE id = ?', [hotelId]);
    return (hotels as any[])[0];
};

export const updateHotel = async (id: string, data: Partial<CreateHotelData>, user: User) => {
    await getHotelById(id, user);

    const updates: string[] = [];
    const values: any[] = [];

    if (data.name) { updates.push('name = ?'); values.push(data.name); }
    if (data.email) { updates.push('email = ?'); values.push(data.email); }
    if (data.phone) { updates.push('phone = ?'); values.push(data.phone); }
    if (data.address) { updates.push('address = ?'); values.push(JSON.stringify(data.address)); }
    if (data.description) { updates.push('description = ?'); values.push(data.description); }
    if (data.amenities) { updates.push('amenities = ?'); values.push(JSON.stringify(data.amenities)); }
    if (data.images) { updates.push('images = ?'); values.push(JSON.stringify(data.images)); }
    if (data.settings) { updates.push('settings = ?'); values.push(JSON.stringify(data.settings)); }

    values.push(id);
    await db.query(`UPDATE hotels SET ${updates.join(', ')} WHERE id = ?`, values);

    const [hotels] = await db.query('SELECT * FROM hotels WHERE id = ?', [id]);
    return (hotels as any[])[0];
};

export const deleteHotel = async (id: string, user: User) => {
    if (user.role !== USER_ROLES.SUPER_ADMIN) {
        throw new AppError('Only super admin can delete hotels', HTTP_STATUS.FORBIDDEN);
    }

    await getHotelById(id, user);
    await db.query('DELETE FROM hotels WHERE id = ?', [id]);
};
