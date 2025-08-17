import { Router } from 'express';
import { auth, permit } from '../middleware/auth.js';
import { createOrder, listOrders, getOrder } from '../controllers/orderController.js';
const router = Router();
router.post('/', auth, createOrder);
router.get('/', auth, listOrders);
router.get('/:id', auth, getOrder);
export default router;
