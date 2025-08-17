import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, index: true },
  description: { type: String },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  images: [{ type: String }],
  featured: { type: Boolean, default: false }
}, { timestamps: true });
productSchema.index({ title: 'text', description: 'text' });
export const Product = mongoose.model('Product', productSchema);
