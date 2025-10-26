import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/authRoutes';
import { startGrpcServer } from './grpc/server';
import logger from './config/logger';
import { pinoMiddleware } from './middleware/pino';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

// Pino HTTP logger middleware
app.use(pinoMiddleware);
app.use(express.json());
app.use("/auth", authRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', message: "Auth Service is running", timestamp: new Date().toISOString() });
})

app.listen(PORT, () => {
  try {
    logger.info(`Auth Service is running on PORT: ${PORT}`)

    // start gRPC server
    startGrpcServer();
  } catch (error) {
    logger.error("Failed to Start Auth Service");
    process.exit(1)
  }
});
