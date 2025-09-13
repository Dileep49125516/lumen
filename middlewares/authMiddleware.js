import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Verify token and attach user info to request
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: 'Authorization header missing' });

  const token = authHeader.split(' ')[1]; // Bearer tokenString

  if (!token)
    return res.status(401).json({ message: 'Token missing' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();
  } catch (error) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
};

// Verify if the user has the required role
export const verifyRole = (requiredRole) => {
  return (req, res, next) => {
    if (!req.user)
      return res.status(401).json({ message: 'Unauthorized' });

    if (req.user.role !== requiredRole)
      return res.status(403).json({ message: 'Access denied' });

    next();
  };
};
