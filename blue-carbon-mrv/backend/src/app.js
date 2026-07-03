const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');        // <-- import cors
const connectDB = require('./config/db');
const projectRoutes = require('./routes/projectRoutes');
const eventRoutes = require('./routes/eventRoutes');
const userRoutes = require('./routes/userRoutes');
const tokenRoutes = require('./routes/tokenRoutes');
const path = require('path');
dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// ✅ Enable CORS
app.use(cors({
    origin: 'http://localhost:5174',  // <-- allow your frontend URL
    credentials: true                 // <-- allow cookies if needed
}));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/projects', projectRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tokens', tokenRoutes);

module.exports = app;
