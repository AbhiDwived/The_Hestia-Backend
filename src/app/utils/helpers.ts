import { PAGINATION } from '@config/constants';

interface PaginationParams {
    page?: number;
    limit?: number;
}

interface PaginationResult {
    skip: number;
    take: number;
    page: number;
    limit: number;
}

/**
 * Calculate pagination parameters
 */
export const getPagination = (params: PaginationParams): PaginationResult => {
    const page = Math.max(1, params.page || PAGINATION.DEFAULT_PAGE);
    const limit = Math.min(
        params.limit || PAGINATION.DEFAULT_LIMIT,
        PAGINATION.MAX_LIMIT
    );

    const skip = (page - 1) * limit;

    return {
        skip,
        take: limit,
        page,
        limit,
    };
};

/**
 * Generate random string
 */
export const generateRandomString = (length: number = 10): string => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
};

/**
 * Sleep utility
 */
export const sleep = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number, currency: string = 'INR'): string => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
    }).format(amount);
};

/**
 * Sanitize object (remove undefined and null values)
 */
export const sanitizeObject = <T extends Record<string, any>>(obj: T): Partial<T> => {
    return Object.entries(obj).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null) {
            acc[key as keyof T] = value;
        }
        return acc;
    }, {} as Partial<T>);
};
