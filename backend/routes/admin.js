import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../database.js';
import freemopayService from '../services/freemopay.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Apply auth middleware to all admin routes
router.use(authMiddleware);

// Get all donations
router.get('/donations', (req, res) => {
  try {
    const { status, limit = 100, offset = 0 } = req.query;

    let query = 'SELECT * FROM donations';
    let params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const donations = db.prepare(query).all(...params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM donations';
    let countParams = [];
    if (status) {
      countQuery += ' WHERE status = ?';
      countParams.push(status);
    }
    const { total } = db.prepare(countQuery).get(...countParams);

    res.json({
      donations,
      total,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Error fetching donations:', error);
    res.status(500).json({ message: 'Failed to fetch donations' });
  }
});

// Get donations statistics
router.get('/stats', (req, res) => {
  try {
    const stats = db.prepare(`
      SELECT
        COUNT(*) as total_donations,
        SUM(CASE WHEN status = 'SUCCESS' THEN amount ELSE 0 END) as total_amount_success,
        SUM(CASE WHEN status = 'PENDING' THEN amount ELSE 0 END) as total_amount_pending,
        SUM(CASE WHEN status = 'FAILED' THEN amount ELSE 0 END) as total_amount_failed,
        COUNT(CASE WHEN status = 'SUCCESS' THEN 1 END) as success_count,
        COUNT(CASE WHEN status = 'PENDING' THEN 1 END) as pending_count,
        COUNT(CASE WHEN status = 'FAILED' THEN 1 END) as failed_count
      FROM donations
    `).get();

    const withdrawalStats = db.prepare(`
      SELECT
        COUNT(*) as total_withdrawals,
        SUM(CASE WHEN status = 'SUCCESS' THEN amount ELSE 0 END) as total_withdrawn,
        COUNT(CASE WHEN status = 'SUCCESS' THEN 1 END) as success_count,
        COUNT(CASE WHEN status = 'PENDING' THEN 1 END) as pending_count,
        COUNT(CASE WHEN status = 'FAILED' THEN 1 END) as failed_count
      FROM withdrawals
    `).get();

    res.json({
      donations: stats,
      withdrawals: withdrawalStats,
      available_balance: (stats.total_amount_success || 0) - (withdrawalStats.total_withdrawn || 0)
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Failed to fetch statistics' });
  }
});

// Get all withdrawals
router.get('/withdrawals', (req, res) => {
  try {
    const { status, limit = 100, offset = 0 } = req.query;

    let query = 'SELECT * FROM withdrawals';
    let params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const withdrawals = db.prepare(query).all(...params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM withdrawals';
    let countParams = [];
    if (status) {
      countQuery += ' WHERE status = ?';
      countParams.push(status);
    }
    const { total } = db.prepare(countQuery).get(...countParams);

    res.json({
      withdrawals,
      total,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  } catch (error) {
    console.error('Error fetching withdrawals:', error);
    res.status(500).json({ message: 'Failed to fetch withdrawals' });
  }
});

// Initialize a withdrawal
router.post('/withdrawals', async (req, res) => {
  try {
    const { receiverPhone, amount } = req.body;

    if (!receiverPhone || !amount) {
      return res.status(400).json({ message: 'Receiver phone and amount are required' });
    }

    if (amount < 100) {
      return res.status(400).json({ message: 'Minimum withdrawal amount is 100 XAF' });
    }

    // Check available balance
    const stats = db.prepare(`
      SELECT
        SUM(CASE WHEN status = 'SUCCESS' THEN amount ELSE 0 END) as total_donations
      FROM donations
    `).get();

    const withdrawalStats = db.prepare(`
      SELECT
        SUM(CASE WHEN status = 'SUCCESS' THEN amount ELSE 0 END) as total_withdrawn
      FROM withdrawals
    `).get();

    const availableBalance = (stats.total_donations || 0) - (withdrawalStats.total_withdrawn || 0);

    if (amount > availableBalance) {
      return res.status(400).json({
        message: `Insufficient balance. Available: ${availableBalance} XAF`
      });
    }

    // Generate unique external ID
    const externalId = `WITH-${Date.now()}-${uuidv4().substring(0, 8)}`;

    // Create callback URL
    const callbackUrl = `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/admin/withdrawals/callback`;

    // Initialize withdrawal with Freemopay
    const withdrawalResult = await freemopayService.initWithdrawal({
      receiver: receiverPhone,
      amount: parseFloat(amount),
      externalId,
      callback: callbackUrl
    });

    // Save withdrawal to database
    const insert = db.prepare(`
      INSERT INTO withdrawals (reference, external_id, receiver_phone, amount, status, message)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    insert.run(
      withdrawalResult.reference,
      externalId,
      receiverPhone,
      amount,
      withdrawalResult.status || 'PENDING',
      withdrawalResult.message || 'Withdrawal initiated'
    );

    res.json({
      success: true,
      reference: withdrawalResult.reference,
      externalId,
      status: withdrawalResult.status,
      message: withdrawalResult.message
    });
  } catch (error) {
    console.error('Error initializing withdrawal:', error);
    res.status(500).json({ message: error.message || 'Failed to initialize withdrawal' });
  }
});

// Callback endpoint for withdrawals
router.post('/withdrawals/callback', async (req, res) => {
  try {
    const { status, reference, amount, externalId, message } = req.body;

    console.log('Received withdrawal callback:', req.body);

    // Update withdrawal in database
    const update = db.prepare(`
      UPDATE withdrawals
      SET status = ?, message = ?, reason = ?, updated_at = CURRENT_TIMESTAMP
      WHERE reference = ? OR external_id = ?
    `);

    update.run(status, message, message, reference, externalId);

    // Send 200 OK to acknowledge receipt
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error processing withdrawal callback:', error);
    // Still send 200 OK to avoid retries
    res.status(200).json({ success: false });
  }
});

export default router;
