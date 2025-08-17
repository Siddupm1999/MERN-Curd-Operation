import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/userRoute.js';

dotenv.config();
const app = express();

app.use(cors()); // ✅ CORS must be enabled for frontend
app.use(express.json()); // ✅ To parse JSON request body

app.use('/api', userRoutes); // ✅ Prefixes your routes with /api

const PORT = process.env.PORT || 8000;
const MONGOURL = process.env.MONGO_URL;

mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log('DB connected');
    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  })
  .catch((error) => console.log(error));
