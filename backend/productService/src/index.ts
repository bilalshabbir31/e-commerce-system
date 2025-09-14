import express from 'express';
import dotenv from 'dotenv';
import productRouter from "./router/productRouter"
import { startGrpcServer } from './grpc/server';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

app.get('/health', (req, res) => {
  res.send('Product Service is running');
})

app.use(express.json());
app.use("/products", productRouter);

app.listen(PORT, () => {
  try {
    console.log(`Product Service is running on PORT: ${PORT}`)
    startGrpcServer();
  } catch (error) {
    console.log(error)
    process.exit(1);
  }
});
