import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { config } from '@config/env';
import { errorMiddleware } from '@middlewares/error.middleware';
import { logger } from '@utils/logger';
import routes from './app/routes';

const app: Application = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
    cors({
        origin: config.corsOrigin,
        credentials: true,
    })
);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Compression middleware
app.use(compression());

// Logging middleware
if (config.nodeEnv === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(
        morgan('combined', {
            stream: { write: (message) => logger.info(message.trim()) },
        })
    );
}

// Root endpoint
app.get('/', (_req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Hestia Hotels API is running',
        version: config.apiVersion,
        timestamp: new Date().toISOString(),
    });
});

// Health check endpoint
app.get('/health', (_req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Server is running',
        timestamp: new Date().toISOString(),
    });
});

// API routes
app.use(`/api/${config.apiVersion}`, routes);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        status: 'error',
        message: `Route ${req.originalUrl} not found`,
    });
});

// Global error handler
app.use(errorMiddleware);

export default app;
