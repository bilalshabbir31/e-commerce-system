import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/authRoutes';
import { startGrpcServer } from './grpc/server';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

app.get('/health', (req, res) => {
  res.send('Auth Service is running');
})

app.use(express.json());
app.use("/auth", authRouter);

app.listen(PORT, () => {
  try {
    console.log(`Auth Service is running on PORT: ${PORT}`)

    // start gRPC server
    startGrpcServer();
  } catch (error) {
    console.log("Failed to Start Auth Service");
    process.exit(1)
  }
});
