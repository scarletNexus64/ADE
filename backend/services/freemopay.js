import axios from 'axios';

class FreemopayService {
  constructor() {
    this.token = null;
    this.tokenExpiry = null;
  }

  get baseUrl() {
    return process.env.FREEMOPAY_BASE_URL || 'https://api-v2.freemopay.com';
  }

  get appKey() {
    const key = process.env.FREEMOPAY_APP_KEY;
    if (!key) {
      console.error('FREEMOPAY_APP_KEY is not set in environment variables');
    }
    return key;
  }

  get secretKey() {
    const key = process.env.FREEMOPAY_SECRET_KEY;
    if (!key) {
      console.error('FREEMOPAY_SECRET_KEY is not set in environment variables');
    }
    return key;
  }

  /**
   * Generate authentication token
   */
  async generateToken() {
    try {
      const response = await axios.post(`${this.baseUrl}/api/v2/payment/token`, {
        appKey: this.appKey,
        secretKey: this.secretKey
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      this.token = response.data.access_token;
      // Set token expiry (3600 seconds = 1 hour)
      this.tokenExpiry = Date.now() + (response.data.expires_in * 1000);

      return this.token;
    } catch (error) {
      console.error('Error generating Freemopay token:', error.response?.data || error.message);
      throw new Error('Failed to authenticate with Freemopay');
    }
  }

  /**
   * Get valid token (generate new one if expired)
   */
  async getValidToken() {
    if (!this.token || Date.now() >= this.tokenExpiry) {
      await this.generateToken();
    }
    return this.token;
  }

  /**
   * Initialize a payment
   */
  async initPayment({ payer, amount, externalId, description, callback }) {
    try {
      const token = await this.getValidToken();

      const response = await axios.post(`${this.baseUrl}/api/v2/payment`, {
        payer,
        amount: String(amount),
        externalId,
        description,
        callback
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error initiating payment:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'Failed to initiate payment');
    }
  }

  /**
   * Get payment status
   */
  async getPaymentStatus(reference) {
    try {
      const token = await this.getValidToken();

      const response = await axios.get(`${this.baseUrl}/api/v2/payment/${reference}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error getting payment status:', error.response?.data || error.message);
      throw new Error('Failed to get payment status');
    }
  }

  /**
   * Initialize a withdrawal
   */
  async initWithdrawal({ receiver, amount, externalId, callback }) {
    try {
      const token = await this.getValidToken();

      const response = await axios.post(`${this.baseUrl}/api/v2/payment/direct-withdraw`, {
        receiver,
        amount: String(amount),
        externalId,
        callback
      }, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error initiating withdrawal:', error.response?.data || error.message);
      throw new Error(error.response?.data?.message || 'Failed to initiate withdrawal');
    }
  }

  /**
   * Get withdrawal status
   */
  async getWithdrawalStatus(reference) {
    try {
      const token = await this.getValidToken();

      const response = await axios.get(`${this.baseUrl}/api/v2/payment/${reference}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error getting withdrawal status:', error.response?.data || error.message);
      throw new Error('Failed to get withdrawal status');
    }
  }
}

export default new FreemopayService();
