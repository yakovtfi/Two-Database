import * as supabaseDAL from '../dal/supabaseDAL.js';

export const registerUser = async (username, password) => {
    if (!username || !password) {
        throw new Error('Username and password are required');
    }

    const existingUser = await supabaseDAL.getUserByUsername(username);
    if (existingUser) {
        throw new Error('Username already exists');
    }

    return await supabaseDAL.createUser(username, password);
};

export const loginUser = async (username, password) => {
    if (!username || !password) {
        throw new Error('Username and password are required');
    }

    const user = await supabaseDAL.verifyUserCredentials(username, password);
    if (!user) {
        throw new Error('Invalid credentials');
    }

    return user;
};

export const authenticateUser = async (username, password) => {
    return await supabaseDAL.verifyUserCredentials(username, password);
};

export const getUserById = async (id) => {
    return await supabaseDAL.getUserById(id);
};
