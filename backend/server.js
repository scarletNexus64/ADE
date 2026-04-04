// Load environment variables FIRST
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import db from './database.js';
import authRoutes from './routes/auth.js';
import donationRoutes from './routes/donations.js';
import adminRoutes from './routes/admin.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Initialize default admin user with proper password hash
const initDefaultAdmin = async () => {
  try {
    const checkAdmin = db.prepare('SELECT * FROM admin_users WHERE username = ?');
    const adminExists = checkAdmin.get('admin');

    if (!adminExists) {
      const passwordHash = await bcrypt.hash('admin123', 10);
      const insertAdmin = db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)');
      insertAdmin.run('admin', passwordHash);
      console.log('Default admin user created (username: admin, password: admin123)');
    }
  } catch (error) {
    console.error('Error initializing default admin:', error);
  }
};

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
const startServer = async () => {
  await initDefaultAdmin();

  app.listen(PORT, () => {
    console.log(`\n==============================================`);
    console.log(`Backend server running on http://localhost:${PORT}`);
    console.log(`==============================================`);
    console.log(`\nAvailable endpoints:`);
    console.log(`- POST   /api/auth/login              - Admin login`);
    console.log(`- POST   /api/donations/init          - Initialize donation`);
    console.log(`- POST   /api/donations/callback      - Freemopay callback`);
    console.log(`- GET    /api/donations/status/:ref   - Get donation status`);
    console.log(`- GET    /api/admin/donations         - Get all donations (auth required)`);
    console.log(`- GET    /api/admin/stats             - Get statistics (auth required)`);
    console.log(`- GET    /api/admin/withdrawals       - Get all withdrawals (auth required)`);
    console.log(`- POST   /api/admin/withdrawals       - Initialize withdrawal (auth required)`);
    console.log(`- GET    /health                      - Health check\n`);
  });
};

startServer();

export default app;
