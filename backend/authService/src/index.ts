import express from 'express';
import dotenv from 'dotenv';
import authRouter from './routes/authRoutes';

dotenv.config();

const PORT = process.env.PORT;
const app = express();

app.get('/health', (req, res) => {
  res.send('Auth Service is running');
})

app.use(express.json());
app.use("/auth", authRouter);

app.listen(PORT, () => {
  console.log(`Auth Service is running on PORT: ${PORT}`)
});
