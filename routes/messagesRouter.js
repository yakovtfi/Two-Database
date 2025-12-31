import express from 'express';
import * as messagesController from '../controllers/messagescontroller.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, messagesController.createMessage);
router.get('/', authenticate, messagesController.getAllMessages);
router.get('/user/:userId', authenticate, messagesController.getMessagesByUser);
router.put('/:id', authenticate, messagesController.updateMessage);
router.delete('/:id', authenticate, messagesController.deleteMessage);

export default router;
