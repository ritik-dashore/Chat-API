import { Router } from 'express';
import { AppDataSource } from '../config/database';
import { Chat } from '../entities/Chat';
import { User } from '../entities/User';

const router = Router();

// POST /user
router.post('/', async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'username required' });

  const userRepo = AppDataSource.getRepository(User);
  const user = userRepo.create({ username });
  await userRepo.save(user);
  res.json({ userId: user.id });
});

// GET /user/:userId/chats
router.get('/:userId/chats', async (req, res) => {
  const { userId } = req.params;
  const chatRepo = AppDataSource.getRepository(Chat);
  const chats = await chatRepo.find({
    where: [
      { user1Id: parseInt(userId) },
      { user2Id: parseInt(userId) }
    ]
  });
  const result = chats.map(chat => ({
    chatId: chat.id,
    members: [chat.user1Id, chat.user2Id]
  }));
  res.json(result);
});

export default router;