const express = require('express');
const path = require('path');

require('dotenv').config({ path: './config/config.env' });

const HOST = process.env.HOST;
const PORT = process.env.PORT;
const MONGO_URL = process.env.MONGODB_URI;

const petRoutes = require('./routes/petRoutes');
const activityRoutes = require('./routes/activityRoutes');

const { logger } = require('./middleware/logger');
const limiter = require('./middleware/rateLimiter');
const connectDB = require('./config/db');

const app = express();

connectDB(MONGO_URL);

app.use(limiter);
app.use(logger);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/pets', petRoutes);
app.use('/activity', activityRoutes);


process.on('uncaughtException', (err) => {
    console.error('Uncaught exception', err);
    process.exit(1);
})

app.listen(PORT, HOST, () => {
    console.log(`Server kører på ${HOST}:${PORT}/`);
}).on('error', (err) => {
    console.error('Server error:', err);
});