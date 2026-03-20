import Payment from '../models/paymentSchema.js';
import Order from '../models/orderSchema.js';
import jwt from 'jsonwebtoken';

const SECRETKEY = 'job_portal;';

// Save payment details and mark order as paid
export const savePayment = async (req, res) => {
  try {
    const { orderId, amount, method, transactionId } = req.body;

    let userId = null;
    const authHeader = req.headers.authorization;
    if (authHeader) {
      try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, SECRETKEY);
        userId = decoded.id;
      } catch (_) {}
    }

    // Save payment record
    const payment = await Payment.create({
      orderId,
      userId,
      amount,
      method,
      transactionId: transactionId || '',
      status: 'Success',
    });

    // Update the related order's payment status
    await Order.findOneAndUpdate(
      { orderId },
      { paymentStatus: 'Paid', paymentMethod: method, status: 'Paid Successfully' }
    );

    res.status(200).json({ success: true, message: 'Payment recorded successfully', payment });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error saving payment' });
  }
};

// Get payment by orderId
export const getPayment = async (req, res) => {
  try {
    const { orderId } = req.params;
    const payment = await Payment.findOne({ orderId }).sort({ createdAt: -1 });
    if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });
    res.status(200).json({ success: true, payment });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error fetching payment' });
  }
};
