import Order from '../models/orderSchema.js';
import jwt from 'jsonwebtoken';

const SECRETKEY = 'job_portal;';

// Place a new order
export const placeOrder = async (req, res) => {
  try {
    const { orderId, category, items, total, address } = req.body;

    // Optionally decode user from token
    let userId = null;
    let userName = 'Guest';
    const authHeader = req.headers.authorization;
    if (authHeader) {
      try {
        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, SECRETKEY);
        userId = decoded.id;
        userName = decoded.name;
      } catch (_) { }
    }

    const order = await Order.create({
      orderId,
      userId,
      userName,
      category,
      items,
      total,
      address,
    });

    res.status(200).json({ success: true, message: 'Order placed successfully', order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error placing order' });
  }
};

// Get order by orderId string
export const getOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOne({ orderId });
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error fetching order' });
  }
};

// Get all orders for a user
export const getUserOrders = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, SECRETKEY);
    const orders = await Order.find({ userId: decoded.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error fetching orders' });
  }
};

// Get all orders for admin
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error fetching all orders' });
  }
};

// Update order status and payment status by admin
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus } = req.body;
    const order = await Order.findByIdAndUpdate(
      id,
      { status, paymentStatus },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.status(200).json({ success: true, message: 'Order status updated successfully', order });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error updating order status' });
  }
};

// Delete order by admin
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    await Order.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: 'Order deleted successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Error deleting order' });
  }
};
