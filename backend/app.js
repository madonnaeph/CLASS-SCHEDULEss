const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Simple route for testing
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Class Schedule Backend is running!',
    timestamp: new Date().toISOString()
  });
});

// Auth route (placeholder)
app.post('/api/auth/login', (req, res) => {
  res.json({ 
    message: 'Login endpoint - to be implemented',
    token: 'demo-token'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;