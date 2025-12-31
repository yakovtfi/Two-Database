import express from 'express';
import { connectDatabase } from './config/MongoData.js';
import { PORT } from './config/server.js';
import usersRouter from './routes/usersRouter.js';
import messagesRouter from './routes/messagesRouter.js';

const app = express();

app.use(express.json());

app.use('/users', usersRouter);
app.use('/messages', messagesRouter);

connectDatabase().then((connected) => {
    if (connected) {
        app.listen(PORT, () => {
            console.log(`Server is running on port http://localhost:${PORT}`);
        });
    }
});
