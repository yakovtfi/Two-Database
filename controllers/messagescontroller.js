import * as messageService from '../services/messageService.js';

export const createMessage = async (req, res) => {
    try {
        const { userId, username, content } = req.body;
        const message = await messageService.createMessage(userId, username, content);
        res.status(201).json({ message: 'Message created successfully', data: message });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const getAllMessages = async (req, res) => {
    try {
        const messages = await messageService.getAllMessages();
        res.status(200).json({ data: messages });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getMessagesByUser = async (req, res) => {
    try {
        const { userId } = req.params;
        
        if (req.user.id !== userId) {
            return res.status(403).json({ error: 'Unauthorized to view these messages' });
        }

        const messages = await messageService.getMessagesByUserId(userId);
        res.status(200).json({ data: messages });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const { content } = req.body;

        const message = await messageService.getMessageById(id);
        if (!message) {
            return res.status(404).json({ error: 'Message not found' });
        }

        if (message.userId.toString() !== req.user.id.toString()) {
            return res.status(403).json({ error: 'Unauthorized to update this message' });
        }

        const updatedMessage = await messageService.updateMessage(id, content);
        res.status(200).json({ message: 'Message updated successfully', data: updatedMessage });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;

        const message = await messageService.getMessageById(id);
        if (!message) {
            return res.status(404).json({ error: 'Message not found' });
        }

        if (message.userId.toString() !== req.user.id.toString()) {
            return res.status(403).json({ error: 'Unauthorized to delete this message' });
        }

        await messageService.deleteMessage(id);
        res.status(200).json({ message: 'Message deleted successfully' });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
