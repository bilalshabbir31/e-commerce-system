import express from 'express';
import dotenv from 'dotenv';
import productRouter from "./router/productRouter"
import { startGrpcServer } from './grpc/server';
import startAllConsumers from './kafka/consumers';
import { pinoMiddleware } from './middleware/pino';
import logger from './config/logger';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', message: "Product Service is running", timestamp: new Date().toISOString() });
})

// Pino HTTP logger middleware
app.use(pinoMiddleware);
app.use(express.json());
app.use("/products", productRouter);

app.listen(PORT, () => {
  try {
    logger.info(`Product Service is running on PORT: ${PORT}`)
    startGrpcServer();
    startAllConsumers();
  } catch (error) {
    logger.error(error)
    process.exit(1);
  }
});
