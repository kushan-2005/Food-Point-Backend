import express from 'express';
import { placeOrder, getOrder, getUserOrders, getAllOrders, updateOrderStatus, deleteOrder } from '../controller/orderController.js';

const router = express.Router();

router.post('/place', placeOrder);
router.get('/track/:orderId', getOrder);
router.get('/my-orders', getUserOrders);

// Admin Routes
router.get('/all', getAllOrders);
router.put('/update-status/:id', updateOrderStatus);
router.delete('/delete/:id', deleteOrder);

export default router;
