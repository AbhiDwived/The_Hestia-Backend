import dotenv from 'dotenv';
import app from './app';
import { config } from '@config/env';
import { logger } from '@utils/logger';
import { connectDatabase } from '@config/database';

// Load environment variables
dotenv.config();

// Handle uncaught exceptions
process.on('uncaughtException', (error: Error) => {
    logger.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
    logger.error(`${error.name}: ${error.message}`);
    process.exit(1);
});

// Connect to database and start server
const startServer = async () => {
    try {
        // Connect to database
        await connectDatabase();
        logger.info('Database connected successfully');

        // Start server
        const server = app.listen(config.port, () => {
            logger.info(`Server running in ${config.nodeEnv} mode on port ${config.port}`);
            logger.info(`API Version: ${config.apiVersion}`);
        });

        // Handle unhandled promise rejections
        process.on('unhandledRejection', (error: Error) => {
            logger.error('UNHANDLED REJECTION! 💥 Shutting down...');
            logger.error(`${error.name}: ${error.message}`);
            server.close(() => {
                process.exit(1);
            });
        });

        // Handle SIGTERM
        process.on('SIGTERM', () => {
            logger.info('👋 SIGTERM RECEIVED. Shutting down gracefully');
            server.close(() => {
                logger.info('💥 Process terminated!');
            });
        });
    } catch (error: any) {
        logger.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
