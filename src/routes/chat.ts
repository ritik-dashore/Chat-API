import { Router } from 'express';
import { AppDataSource } from '../config/database';
import { Chat } from '../entities/Chat';
import { Message } from '../entities/Message';
import { MessageRead } from '../entities/MessageRead';
import { UserLastSeen } from '../entities/UserLastSeen';

const router = Router();

// POST /chat/create
router.post('/create', async (req, res) => {
  const { userAId, userBId } = req.body;
  if (!userAId || !userBId) return res.status(400).json({ error: 'userAId and userBId required' });

  const chatRepo = AppDataSource.getRepository(Chat);
  let chat = await chatRepo.findOne({
    where: [
      { user1Id: Math.min(userAId, userBId), user2Id: Math.max(userAId, userBId) }
    ]
  });
  if (!chat) {
    chat = chatRepo.create({ user1Id: Math.min(userAId, userBId), user2Id: Math.max(userAId, userBId) });
    await chatRepo.save(chat);
  }
  res.json({ chatId: chat.id });
});

// POST /chat/:chatId/message/send
router.post('/:chatId/message/send', async (req, res) => {
//   const { chatId } = req.params;
  const { senderId, text, chatId } = req.body;
  if (!senderId || !text) return res.status(400).json({ error: 'senderId and text required' });

  const messageRepo = AppDataSource.getRepository(Message);
  const message = messageRepo.create({ chatId: parseInt(chatId), senderId, text });
  await messageRepo.save(message);
  res.json({ messageId: message.id });
});

// GET /chat/:chatId/messages
router.get('/:chatId/messages', async (req, res) => {
  const { chatId } = req.params;
  const limit = parseInt(req.query.limit as string) || 50;
  const messageRepo = AppDataSource.getRepository(Message);
  const messages = await messageRepo.find({
    where: { chatId: parseInt(chatId) },
    order: { sentAt: 'DESC' },
    take: limit
  });
  res.json(messages);
});

// POST /chat/:chatId/message/:messageId/read
router.post('/:chatId/message/:messageId/read', async (req, res) => {
  const { messageId } = req.params;
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: 'userId required' });

  const readRepo = AppDataSource.getRepository(MessageRead);
  const existing = await readRepo.findOne({ where: { messageId: parseInt(messageId), userId } });
  if (!existing) {
    const read = readRepo.create({ messageId: parseInt(messageId), userId });
    await readRepo.save(read);
  }
  res.json({ success: true });
});

// POST /chat/:chatId/lastseen
router.post('/:chatId/lastseen', async (req, res) => {
  const { chatId } = req.params;
  const { userId, messageId } = req.body;
  if (!userId || !messageId) return res.status(400).json({ error: 'userId and messageId required' });

  const lastSeenRepo = AppDataSource.getRepository(UserLastSeen);
  let lastSeen = await lastSeenRepo.findOne({ where: { userId, chatId: parseInt(chatId) } });
  if (lastSeen) {
    lastSeen.messageId = messageId;
    await lastSeenRepo.save(lastSeen);
  } else {
    lastSeen = lastSeenRepo.create({ userId, chatId: parseInt(chatId), messageId });
    await lastSeenRepo.save(lastSeen);
  }
  res.json({ success: true });
});

export default router;