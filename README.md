# Chat Backend

A Node.js TypeScript backend for chat application using MySQL.

## Setup

1. Install dependencies: `npm install`

2. Set up MySQL database named 'chatdb' with user 'root' and no password (or update `src/config/database.ts`)

3. Build: `npm run build`

4. Start: `npm start` or `npm run dev` for development

## APIs

- `POST /user` - Create a new user
- `POST /chat/create` - Create or get chat between two users
- `POST /chat/:chatId/message/send` - Send a message in a chat
- `GET /chat/:chatId/messages?limit=50` - Get messages in a chat
- `POST /chat/:chatId/message/:messageId/read` - Mark a message as read
- `POST /chat/:chatId/lastseen` - Update last seen message for a user in a chat
- `GET /user/:userId/chats` - List chats for a user

## Database Schema

- `users`: id, username
- `chats`: id, user1Id, user2Id, createdAt
- `messages`: id, chatId, senderId, text, sentAt
- `message_reads`: id, messageId, userId, readAt
- `user_last_seen`: id, userId, chatId, messageId

Database synchronization is enabled for development.