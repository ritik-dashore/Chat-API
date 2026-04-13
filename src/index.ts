import 'reflect-metadata';
import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import { AppDataSource } from './config/database';
import chatRoutes from './routes/chat';
import userRoutes from './routes/user';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/chat', chatRoutes);
app.use('/user', userRoutes);

AppDataSource.initialize().then(() => {
  console.log('Database connected');
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch(error => console.log(error));