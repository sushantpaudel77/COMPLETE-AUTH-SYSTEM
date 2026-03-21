import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import userRoutes from './routes/user.js';
import { createClient } from 'redis';
import cors from 'cors';

import cookieParser from 'cookie-parser';

dotenv.config();

await connectDB();

const redisUrl = process.env.REDIS_URL;

if (!redisUrl) {
  console.log('Missing Redis URL');
  process.exit(1);
}

export const redisClient = createClient({
  url: redisUrl,
});

redisClient
  .connect()
  .then(() => console.log(`Connected to Redis`))
  .catch(console.error);

const app = express();

// middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
  })
);

// routes
app.use('/api/v1', userRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}.`);
});
