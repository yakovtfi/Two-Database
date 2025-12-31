import { messages } from '../models/massages.js';
import * as supabaseDAL from './supabaseDAL.js';

export const createMessage = async (userId, username, content) => {
    
    const user = await supabaseDAL.getUserById(userId);
    if (!user) {
        throw new Error('User ID does not exist - cannot create message for invalid user');
    }

    const message = new messages({
        userId,
        username,
        content,
        createdAt: new Date(),
        updatedAt: new Date()
    });
    
    return await message.save();
};

export const getAllMessages = async () => {
    return await messages.find().sort({ createdAt: -1 });
};

export const getMessagesByUserId = async (userId) => {

    const user = await supabaseDAL.getUserById(userId);
    if (!user) {
        throw new Error('User ID does not exist');
    }
    
    return await messages.find({ userId }).sort({ createdAt: -1 });
};

export const getMessageById = async (id) => {
    return await messages.findById(id);
};

export const updateMessage = async (id, content) => {
    return await messages.findByIdAndUpdate(
        id,
        { content, updatedAt: new Date() },
        { new: true }
    );
};

export const deleteMessage = async (id) => {
    return await messages.findByIdAndDelete(id);
};
