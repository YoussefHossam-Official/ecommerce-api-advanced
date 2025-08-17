import { Product } from '../models/Product.js';
import { slugify } from '../utils/slugify.js';
export const createProduct = async (req, res, next) => {
  try {
    const { title, description, price, stock, category, images, featured } = req.body;
    const slug = slugify(title);
    const exists = await Product.findOne({ slug });
    const product = await Product.create({ title, slug: exists ? `${slug}-${Date.now()}` : slug, description, price, stock, category, images, featured });
    res.status(201).json(product);
  } catch (e) { next(e); }
};
export const listProducts = async (req, res, next) => {
  try {
    const { q, category, minPrice, maxPrice, page=1, limit=10, sort='-createdAt' } = req.query;
    const filter = {};
    if (q) filter.$text = { $search: q };
    if (category) filter.category = category;
    if (minPrice) filter.price = { ...(filter.price||{}), $gte: Number(minPrice) };
    if (maxPrice) filter.price = { ...(filter.price||{}), $lte: Number(maxPrice) };
    const skip = (Number(page)-1) * Number(limit);
    const [items, total] = await Promise.all([ Product.find(filter).populate('category').sort(sort).skip(skip).limit(Number(limit)), Product.countDocuments(filter) ]);
    res.json({ data: items, meta: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total/Number(limit)||1) } });
  } catch (e) { next(e); }
};
export const getProduct = async (req, res, next) => {
  try {
    const p = await Product.findOne({ slug: req.params.slug }).populate('category');
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (e) { next(e); }
};
export const updateProduct = async (req, res, next) => {
  try {
    const p = await Product.findOne({ slug: req.params.slug });
    if (!p) return res.status(404).json({ message: 'Product not found' });
    Object.assign(p, req.body);
    if (req.body.title) p.slug = slugify(req.body.title) + '-' + p._id.toString().slice(-6);
    await p.save();
    res.json(p);
  } catch (e) { next(e); }
};
export const deleteProduct = async (req, res, next) => {
  try {
    const p = await Product.findOne({ slug: req.params.slug });
    if (!p) return res.status(404).json({ message: 'Product not found' });
    await p.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
