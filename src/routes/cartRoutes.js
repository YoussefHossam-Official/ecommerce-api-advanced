import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { getCart, addToCart, updateCart, clearCart } from '../controllers/cartController.js';
const router = Router();
router.get('/', auth, getCart);
router.post('/add', auth, addToCart);
router.patch('/', auth, updateCart);
router.delete('/clear', auth, clearCart);
export default router;
