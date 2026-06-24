const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const { projectTaskRouter, taskRouter } = require('./routes/taskRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

// Public auth routes
app.use('/api/auth', authRoutes);

// Protected routes — require valid JWT
app.use('/api/projects', authMiddleware, projectRoutes);
app.use('/api/projects/:projectId/tasks', authMiddleware, projectTaskRouter);
app.use('/api/tasks', authMiddleware, taskRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'ElectroTask API is running.' });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

module.exports = app;
