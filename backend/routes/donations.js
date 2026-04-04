import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../database.js';
import freemopayService from '../services/freemopay.js';

const router = express.Router();

// Initialize a donation
router.post('/init', async (req, res) => {
  try {
    const { donorPhone, donorName, donorEmail, amount, description } = req.body;

    if (!donorPhone || !amount) {
      return res.status(400).json({ message: 'Donor phone and amount are required' });
    }

    if (amount < 100) {
      return res.status(400).json({ message: 'Minimum donation amount is 100 XAF' });
    }

    // Generate unique external ID
    const externalId = `DON-${Date.now()}-${uuidv4().substring(0, 8)}`;

    // Create callback URL - will be updated when deployed
    const callbackUrl = `${process.env.BACKEND_URL || 'http://localhost:3001'}/api/donations/callback`;

    // Initialize payment with Freemopay
    const paymentResult = await freemopayService.initPayment({
      payer: donorPhone,
      amount: parseFloat(amount),
      externalId,
      description: description || 'Donation to AED',
      callback: callbackUrl
    });

    // Save donation to database
    const insert = db.prepare(`
      INSERT INTO donations (reference, external_id, donor_phone, donor_name, donor_email, amount, status, message)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insert.run(
      paymentResult.reference,
      externalId,
      donorPhone,
      donorName || null,
      donorEmail || null,
      amount,
      paymentResult.status || 'PENDING',
      paymentResult.message || 'Payment initiated'
    );

    res.json({
      success: true,
      reference: paymentResult.reference,
      externalId,
      status: paymentResult.status,
      message: paymentResult.message
    });
  } catch (error) {
    console.error('Error initializing donation:', error);
    res.status(500).json({ message: error.message || 'Failed to initialize donation' });
  }
});

// Callback endpoint for Freemopay
router.post('/callback', async (req, res) => {
  try {
    const { status, reference, amount, transactionType, externalId, message } = req.body;

    console.log('Received callback:', req.body);

    // Update donation in database
    const update = db.prepare(`
      UPDATE donations
      SET status = ?, message = ?, reason = ?, updated_at = CURRENT_TIMESTAMP
      WHERE reference = ? OR external_id = ?
    `);

    update.run(status, message, message, reference, externalId);

    // Send 200 OK to acknowledge receipt
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error processing callback:', error);
    // Still send 200 OK to avoid retries
    res.status(200).json({ success: false });
  }
});

// Get donation status
router.get('/status/:reference', async (req, res) => {
  try {
    const { reference } = req.params;

    const donation = db.prepare(`
      SELECT * FROM donations WHERE reference = ? OR external_id = ?
    `).get(reference, reference);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Optionally fetch latest status from Freemopay
    try {
      const paymentStatus = await freemopayService.getPaymentStatus(donation.reference);

      // Update if status changed
      if (paymentStatus.status !== donation.status) {
        const update = db.prepare(`
          UPDATE donations
          SET status = ?, reason = ?, updated_at = CURRENT_TIMESTAMP
          WHERE reference = ?
        `);
        update.run(paymentStatus.status, paymentStatus.reason, donation.reference);
        donation.status = paymentStatus.status;
        donation.reason = paymentStatus.reason;
      }
    } catch (error) {
      console.error('Error fetching payment status from Freemopay:', error);
    }

    res.json(donation);
  } catch (error) {
    console.error('Error getting donation status:', error);
    res.status(500).json({ message: 'Failed to get donation status' });
  }
});

export default router;
