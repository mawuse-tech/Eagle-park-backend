import mongoose from 'mongoose';

const connectDatabase = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined');
  }

  await mongoose.connect(mongoUri, {
    dbName: 'eagle_park_ecommerce',
  });

  console.log('MongoDB connected successfully');
};

export default connectDatabase;
