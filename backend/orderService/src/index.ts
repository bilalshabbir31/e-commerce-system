import express from 'express';
import dotenv from 'dotenv';
import orderRouter from './routes/orderRoutes';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

app.get('/health', (req, res) => {
  res.send('Order Service is running');
})

app.use(express.json());
app.use("/orders", orderRouter);

app.listen(PORT, () => {
  console.log(`Order Service is running on PORT: ${PORT}`)
});
