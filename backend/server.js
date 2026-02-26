import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import todoRoutes from './routes/todoRoutes.js';


const app = express();
dotenv.config();
connectDB();

app.use(cors());
app.use(express.json());
app.use('/api/todos',todoRoutes)


const PORT = process.env.PORT || 5001;
app.listen(PORT,()=>console.log(`server running on port ${PORT}`));