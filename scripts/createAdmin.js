import 'dotenv/config';

import mongoose from 'mongoose';

import connectDatabase from '../src/config/database.js';
import User from '../src/models/User.js';

const createAdmin = async () => {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      'ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD must be provided for this command',
    );
  }

  await connectDatabase();

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error(`A user with the email ${email} already exists; no changes were made`);
    error.code = 'ADMIN_EMAIL_EXISTS';
    throw error;
  }

  const admin = await User.create({
    name,
    email,
    password,
    role: 'admin',
  });

  console.log('Admin created successfully');
  console.log(`Name: ${admin.name}`);
  console.log(`Email: ${admin.email}`);
  console.log(`Role: ${admin.role}`);
};

try {
  await createAdmin();
} catch (error) {
  if (error.code === 11000) {
    console.error('A user with that email already exists; no changes were made');
  } else {
    console.error(error.message);
  }

  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
