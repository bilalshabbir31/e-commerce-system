import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import orderRouter from './routes/orderRoutes';
import logger from './config/logger';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', message: "Order Service is running", timestamp: new Date().toISOString() });
})

app.use(express.json());
app.use("/orders", orderRouter);

app.listen(PORT, () => {
  logger.info(`Order Service is running on PORT: ${PORT}`)
});
