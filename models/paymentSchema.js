import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  orderId: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: { type: Number, required: true },
  method: { type: String, enum: ['card', 'upi', 'qr'], required: true },
  transactionId: { type: String, default: '' },
  status: { type: String, enum: ['Success', 'Failed', 'Pending'], default: 'Success' },
}, { timestamps: true });

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
