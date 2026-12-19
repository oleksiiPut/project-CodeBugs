import express from 'express';
import 'dotenv/config';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from "cookie-parser";

import { errors } from 'celebrate';
import { connectToMongoDB } from './db/connectToMongoDB.js';
import { logger } from './middleware/logger.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRouter from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import categoriesRouter from './routes/categoryRoutes.js';
import articlesRouter from './routes/articleRoutes.js';

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(logger);
app.use(helmet());
app.use(express.json());
app.use(cors());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/users', userRoutes);
app.use('/api/articles', articlesRouter);
app.use('/api/categories', categoriesRouter);

app.use(notFoundHandler);
app.use(errors());
app.use(errorHandler);

await connectToMongoDB();

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
