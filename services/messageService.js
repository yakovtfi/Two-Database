import * as mongoDAL from '../dal/mongoDAL.js';

export const createMessage = async (userId, username, content) => {
    if (!userId || !username || !content) {
        throw new Error('userId, username, and content are required');
    }

    return await mongoDAL.createMessage(userId, username, content);
};

export const getAllMessages = async () => {
    return await mongoDAL.getAllMessages();
};

export const getMessagesByUserId = async (userId) => {
    return await mongoDAL.getMessagesByUserId(userId);
};

export const updateMessage = async (messageId, content) => {
    if (!content) {
        throw new Error('Content is required');
    }

    return await mongoDAL.updateMessage(messageId, content);
};

export const deleteMessage = async (messageId) => {
    return await mongoDAL.deleteMessage(messageId);
};

export const getMessageById = async (messageId) => {
    return await mongoDAL.getMessageById(messageId);
};
