import * as userService from '../services/userService.js';

export const authenticate = async (req, res, next) => {
    const username = req.headers['x-username'];
    const password = req.headers['x-password'];

    if (!username || !password) {
        return res.status(401).json({ error: 'Username and password are required' });
    }

    const user = await userService.authenticateUser(username, password);
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    req.user = user;
    next();
};
