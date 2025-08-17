import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
export const auth = async (req, res, next) => {
  const header = req.header('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'Invalid token' });
    req.user = user;
    next();
  } catch (e) { res.status(401).json({ message: 'Unauthorized' }); }
};
export const permit = (...roles) => (req,res,next) => {
  if(!req.user) return res.status(401).json({ message: 'Unauthorized' });
  if(!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
  next();
};
