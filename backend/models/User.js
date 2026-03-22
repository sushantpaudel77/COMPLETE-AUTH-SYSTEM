import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required.'],
      minlength: 8,
    },
    role: {
      type: String,
      // enum: ['user', 'admin', 'moderator'],
      default: 'user',
    },
    googleId: {
      type: String,
      sparse: true,
      unique: true,
      index: true,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', schema);
