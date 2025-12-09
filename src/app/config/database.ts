import mysql from 'mysql2/promise';
import { logger } from '@utils/logger';

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'hestia_hotels',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

export const connectDatabase = async (): Promise<void> => {
    try {
        const connection = await pool.getConnection();
        logger.info('Database connection established');
        connection.release();
    } catch (error) {
        logger.error('Database connection failed:', error);
        throw error;
    }
};

export const disconnectDatabase = async (): Promise<void> => {
    try {
        await pool.end();
        logger.info('Database connection closed');
    } catch (error) {
        logger.error('Error closing database connection:', error);
        throw error;
    }
};

export { pool as db };
export default pool;
