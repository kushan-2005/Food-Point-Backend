import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: { type: String },
  category: { type: String, required: true },
  items: [
    {
      name: { type: String, required: true },
      qty: { type: Number, required: true },
      price: { type: Number, required: true },
    },
  ],
  total: { type: Number, required: true },
  address: { type: String, required: true },
  status: {
    type: String,
    enum: ['Order Confirmed', 'Preparing Food', 'Out for Delivery', 'Delivered', 'Paid Successfully'],
    default: 'Order Confirmed',
  },
  paymentStatus: { type: String, enum: ['Pending', 'Paid'], default: 'Pending' },
  paymentMethod: { type: String, default: '' },
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
export default Order;
