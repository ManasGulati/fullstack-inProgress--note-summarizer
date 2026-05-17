import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';
import { notFoundHandler } from './middlewares/notFound.middleware';

const app = express();

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Allow the configured client URL in production, but be permissive in development
const corsOptions = process.env.NODE_ENV === 'production'
	? { origin: process.env.CLIENT_URL || 'http://localhost:5173' }
	: { origin: true, credentials: true };

app.use(cors(corsOptions));

app.use('/api', routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
