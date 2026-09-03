import jwt from 'jsonwebtoken';

import User from '../models/User.js';

const createToken = (user) => {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    const error = new Error('JWT_SECRET is not defined');
    error.statusCode = 500;
    throw error;
  }

  return jwt.sign(
    { userId: user.id },
    jwtSecret,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
  );
};

export const register = async (request, response) => {
  const { name, email, password } = request.body;

  if (
    typeof name !== 'string'
    || typeof email !== 'string'
    || typeof password !== 'string'
    || !name.trim()
    || !email.trim()
    || !password
  ) {
    return response.status(400).json({
      success: false,
      message: 'Name, email, and password are required',
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    return response.status(409).json({
      success: false,
      message: 'A user with that email already exists',
    });
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
  });

  return response.status(201).json({
    success: true,
    message: 'User registered successfully',
    user,
  });
};

export const login = async (request, response) => {
  const { email, password } = request.body;

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return response.status(400).json({
      success: false,
      message: 'Email and password are required',
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  const passwordIsValid = user && await user.comparePassword(password);

  if (!passwordIsValid) {
    return response.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  return response.status(200).json({
    success: true,
    token: createToken(user),
    user: user.toJSON(),
  });
};

export const getCurrentUser = (request, response) => {
  response.status(200).json({
    success: true,
    user: request.user,
  });
};
