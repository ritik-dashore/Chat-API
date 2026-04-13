import { DataSource } from 'typeorm';
import { User } from '../entities/User';
import { Chat } from '../entities/Chat';
// import dotenv from 'dotenv';
import { Message } from '../entities/Message';
import { MessageRead } from '../entities/MessageRead';
import { UserLastSeen } from '../entities/UserLastSeen';
import 'dotenv/config';

export const AppDataSource = new DataSource({
  type: 'mysql',
  // host: 'localhost',
  // port: 3306,
  // username: 'root',
  // password: '', // Set your MySQL password here
  // database: 'chatdb',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  // password: '',
  database: process.env.DB_NAME,
  synchronize: true, // For development; disable in production
  logging: false,
  entities: [User, Chat, Message, MessageRead, UserLastSeen],
});