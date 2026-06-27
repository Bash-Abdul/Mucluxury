import express from 'express';
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser';

import { env } from './config/env.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/error.middleware.js';

export function createApp() {
    const app = express();

    app.use(cookieParser());


    app.use(helmet());
    app.use(cors({
        origin: env.CORS_ORIGIN ?? 'http://localhost:5173',
        credentials: true,
    }));

    app.use(express.json({ limit: '10mb' }))
    app.use(express.urlencoded({ extended: true }))

    app.get('/health', (req, res)=> {
        res.json({
            success: true,
            message: 'Health route working successfully, oh and Eunice wants to see her name'
        })
    })


    // note: notFound and errorHandler should be registered after all routes
    app.use(notFound);
    app.use(errorHandler);

    return app;
}