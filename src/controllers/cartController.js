import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart) { cart = await Cart.create({ user: req.user._id, items: [] }); }
    res.json(cart);
  } catch (e) { next(e); }
};
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity=1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    const idx = cart.items.findIndex(i => String(i.product) === String(productId));
    if (idx >= 0) cart.items[idx].quantity += Number(quantity);
    else cart.items.push({ product: productId, quantity: Number(quantity) });
    await cart.save();
    res.json(cart);
  } catch (e) { next(e); }
};
export const updateCart = async (req, res, next) => {
  try {
    const { items } = req.body; // [{ product, quantity }]
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    cart.items = items;
    await cart.save();
    res.json(cart);
  } catch (e) { next(e); }
};
export const clearCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.json({ message: 'Cart empty' });
    cart.items = [];
    await cart.save();
    res.json({ message: 'Cleared' });
  } catch (e) { next(e); }
};
