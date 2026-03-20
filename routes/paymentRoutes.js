import express from 'express';
import { savePayment, getPayment } from '../controller/paymentController.js';

const router = express.Router();

router.post('/save', savePayment);
router.get('/:orderId', getPayment);

export default router;
