import jwt from 'jsonwebtoken';
import { generateAccessToken, verifyRefreshToken } from '../config/generateToken.js';
import { redisClient } from '../index.js';
import { User } from '../models/User.js';

export const isAuth = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;
    const refreshToken = req.cookies.refreshToken;

    let userId = null;

    if (accessToken) {
      try {
        const decodedData = jwt.verify(accessToken, process.env.JWT_SECRET);
        userId = decodedData.id;
      } catch {
        // Access token expired/invalid: fallback to refresh token below.
      }
    }

    if (!userId && refreshToken) {
      const decodedRefresh = await verifyRefreshToken(refreshToken);
      if (decodedRefresh?.id) {
        userId = decodedRefresh.id;
        generateAccessToken(userId, res);
      }
    }

    if (!userId) {
      return res.status(403).json({
        message: 'Please login - no token',
      });
    }

    const cacheUser = await redisClient.get(`user:${userId}`);
    if (cacheUser) {
      req.user = JSON.parse(cacheUser);
      return next();
    }

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(400).json({
        message: 'No user with this ID',
      });
    }

    await redisClient.setEx(`user:${user._id}`, 3600, JSON.stringify(user));

    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
