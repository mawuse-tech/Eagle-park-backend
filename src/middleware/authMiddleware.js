import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

import User from '../models/User.js';

export const authenticate = async (request, response, next) => {
  const authorizationHeader = request.get('authorization');

  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return response.status(401).json({
      success: false,
      message: 'Authentication token is required',
    });
  }

  const token = authorizationHeader.slice(7).trim();

  if (!token) {
    return response.status(401).json({
      success: false,
      message: 'Authentication token is required',
    });
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    const error = new Error('JWT_SECRET is not defined');
    error.statusCode = 500;
    return next(error);
  }

  let payload;

  try {
    payload = jwt.verify(token, jwtSecret);
  } catch (error) {
    return response.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token',
    });
  }

  if (!payload.userId || !mongoose.isValidObjectId(payload.userId)) {
    return response.status(401).json({
      success: false,
      message: 'Invalid authentication token',
    });
  }

  const user = await User.findById(payload.userId);

  if (!user) {
    return response.status(401).json({
      success: false,
      message: 'Invalid authentication token',
    });
  }

  request.user = user;
  return next();
};

export const authorize = (...roles) => (request, response, next) => {
  if (!request.user || !roles.includes(request.user.role)) {
    return response.status(403).json({
      success: false,
      message: 'You do not have permission to access this resource',
    });
  }

  return next();
};
