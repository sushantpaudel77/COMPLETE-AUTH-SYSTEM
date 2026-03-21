import mongoose from 'mongoose';

export const connectDB = () => {
  mongoose
    .connect(process.env.MONGO_URI, {
      dbName: 'complete_auth_system',
    })
    .then(() => {
      console.log('Connected to database.');
    })
    .catch((err) => {
      console.log(`Error connecting to database: ${err.message || err}`);
    });
};
