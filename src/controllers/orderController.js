import { Cart } from '../models/Cart.js';
import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
export const createOrder = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart empty' });
    const items = cart.items.map(i => ({ product: i.product._id, quantity: i.quantity, price: i.product.price }));
    const total = items.reduce((s,i)=> s + i.price * i.quantity, 0);
    const order = await Order.create({ user: req.user._id, items, total, address: req.body.address || '' });
    // Clear cart
    cart.items = []; await cart.save();
    res.status(201).json(order);
  } catch (e) { next(e); }
};
export const listOrders = async (req, res, next) => {
  try {
    const orders = await Order.find(req.user.role==='admin' ? {} : { user: req.user._id }).populate('items.product');
    res.json(orders);
  } catch (e) { next(e); }
};
export const getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (String(order.user) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    res.json(order);
  } catch (e) { next(e); }
};
