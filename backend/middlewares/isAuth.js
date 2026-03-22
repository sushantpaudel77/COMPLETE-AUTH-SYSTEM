import jwt from 'jsonwebtoken';
import {
  generateAccessToken,
  isSessionActive,
  verifyRefreshToken,
} from '../config/generateToken.js';
import { redisClient } from '../index.js';
import { User } from '../models/User.js';

export const isAuth = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;
    const refreshToken = req.cookies.refreshToken;

    let userId = null;
    let sessionId = null;

    let decodedAccess = null;
    if (accessToken) {
      try {
        decodedAccess = jwt.verify(accessToken, process.env.JWT_SECRET);
      } catch {
        /* expired or invalid */
      }
    }

    if (decodedAccess?.id && decodedAccess?.sessionId) {
      userId = decodedAccess.id;
      sessionId = decodedAccess.sessionId;
    } else if (refreshToken) {
      const decodedRefresh = await verifyRefreshToken(refreshToken);
      if (decodedRefresh?.id && decodedRefresh?.sessionId) {
        userId = decodedRefresh.id;
        sessionId = decodedRefresh.sessionId;
        generateAccessToken(userId, sessionId, res);
      }
    }

    if (!userId || !sessionId) {
      return res.status(403).json({
        message: 'Please login - no token',
      });
    }

    const sessionActive = await isSessionActive(userId, sessionId);
    if (!sessionActive) {
      res.clearCookie('refreshToken');
      res.clearCookie('csrfToken');
      res.clearCookie('accessToken');

      return res.status(401).json({
        message: 'Session Expired. Your have been loggedIn from another device.',
      });
    }

    const cacheUser = await redisClient.get(`user:${userId}`);
    if (cacheUser) {
      req.user = JSON.parse(cacheUser);
      req.sessionId = sessionId;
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
    req.sessionId = sessionId;

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const authorizedAdmin = async (req, res, next) => {
  const user = req.user;
  if (user.role !== 'admin') {
    return res.status(401).json({
      message: 'You are not allowed for this activity.',
    });
  }
  next();
};
