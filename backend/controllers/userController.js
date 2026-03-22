import { generateCSRFToken } from '../config/csrfMiddleware.js';
import {
  generateAccessToken,
  generateToken,
  revokeRefreshToken,
  verifyRefreshToken,
} from '../config/generateToken.js';
import { getOtpHtml, getVerifyEmailHtml, getResetPasswordHtml } from '../config/html.js';
import sendMail from '../config/sendMail.js';
import { redisClient } from '../index.js';
import TryCatch from '../middlewares/TryCatch.js';
import { User } from '../models/User.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { OAuth2Client } from 'google-auth-library';

let googleOAuthClient = null;
function getGoogleOAuthClient() {
  if (!process.env.GOOGLE_CLIENT_ID) return null;
  if (!googleOAuthClient) {
    googleOAuthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
  }
  return googleOAuthClient;
}

export const registerUser = TryCatch(async (req, res) => {
  const { name, email, password } = req.body;

  const rateLimitKey = `register-rate-limit:${req.ip}:${email}`;

  if (await redisClient.get(rateLimitKey)) {
    return res.status(429).json({
      message: 'Too many requests, try again later.',
    });
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({
      message: 'User already exists',
    });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  // http://localhost:5173/fshdfasdfh->(token)
  const verifyToken = crypto.randomBytes(32).toString('hex');

  const verifyKey = `verify:${verifyToken}`;

  const dataToStore = JSON.stringify({
    name,
    email,
    password: hashPassword,
  });

  await redisClient.set(verifyKey, dataToStore, { EX: 300 });

  const subject = 'Verify your email for Account creation';
  const html = getVerifyEmailHtml({ email, token: verifyToken });

  await sendMail({ email, subject, html });

  await redisClient.set(rateLimitKey, 'true', { EX: 60 });

  res.json({
    message:
      'If your email is valid, a verification link has been sent. It will be expire in 5 minutes.',
  });
});

export const verifyUser = TryCatch(async (req, res) => {
  const { token } = req.params;

  console.log(token);

  if (!token) {
    return res.status(400).json({
      message: 'Verification token is required',
    });
  }

  const verifyKey = `verify:${token}`;

  const userDataJson = await redisClient.get(verifyKey);

  if (!userDataJson) {
    return res.status(400).json({
      message: 'Verification link is expired',
    });
  }

  await redisClient.del(verifyKey);

  const userData = JSON.parse(userDataJson);

  const existingUser = await User.findOne({ email: userData.email });

  if (existingUser) {
    return res.status(400).json({
      message: 'User already exists',
    });
  }

  const newUser = await User.create({
    name: userData.name,
    email: userData.email,
    password: userData.password,
  });

  res.status(201).json({
    message: 'Email verified successfully! Your account has been created.',
    user: { _id: newUser._id, name: newUser.name, email: newUser.email },
  });
});

export const loginUser = TryCatch(async (req, res) => {
  const { email, password } = req.body;

  const rateLimitKey = `login-rate-limit:${req.ip}:${email}`;

  if (await redisClient.get(rateLimitKey)) {
    return res.status(429).json({
      message: 'Too many requests, try again later.',
    });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({
      message: 'Invalid Credentials!',
    });
  }

  const comparePassword = await bcrypt.compare(password, user.password);

  if (!comparePassword) {
    return res.status(400).json({
      message: 'Invalid Credentials!',
    });
  }

  const OTP = Math.floor(100000 + Math.random() * 900000).toString();

  const OTPKey = `OTP:${email}`;

  await redisClient.set(OTPKey, JSON.stringify(OTP), { EX: 300 });

  const subject = 'OTP for verification';

  const html = getOtpHtml({ email, OTP });

  await sendMail({ email, subject, html });

  await redisClient.set(rateLimitKey, 'true', { EX: 60 });

  res.json({
    message: 'If your email is valid, and OTP has been sent. It will be valid for 5 min.',
  });
});

export const verifyOTP = TryCatch(async (req, res) => {
  const { email, OTP } = req.body;

  if (!email || !OTP) {
    return res.status(400).json({
      message: 'Please provide all details',
    });
  }

  const OTPKey = `OTP:${email}`;

  const storedOTPString = await redisClient.get(OTPKey);

  if (!storedOTPString) {
    return res.status(400).json({
      message: 'OTP Expired!',
    });
  }

  const storedOTP = JSON.parse(storedOTPString);

  if (storedOTP !== OTP) {
    return res.status(400).json({
      message: 'Invalid OTP!',
    });
  }

  await redisClient.del(OTPKey);

  let user = await User.findOne({ email });

  const tokenData = await generateToken(user._id, res);

  res.status(200).json({
    message: `Welcome ${user.name}`,
    user,
    sessionInfo: {
      sessionId: tokenData.sessionId,
      loginTime: new Date().toISOString(),
      csrfToken: tokenData.csrfToken,
    },
  });
});

export const myProfile = TryCatch(async (req, res) => {
  const user = req.user;
  const sessionId = req.sessionId;
  const sessionData = await redisClient.get(`session:${sessionId}`);
  let sessionInfo = null;

  if (sessionData) {
    const parsedSession = JSON.parse(sessionData);
    sessionInfo = {
      sessionId,
      loginTime: parsedSession.createdAt,
      lastActivity: parsedSession.lastActivity,
    };
  }

  res.json({ user, sessionInfo });
});

export const refreshToken = TryCatch(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(403).json({
      message: 'Invalid refresh token',
    });
  }

  const decode = await verifyRefreshToken(refreshToken);

  if (!decode) {
    res.clearCookie('refreshToken');
    res.clearCookie('csrfToken');
    res.clearCookie('accessToken');

    return res.status(403).json({
      message: 'Session Expired. Please login',
    });
  }

  generateAccessToken(decode.id, decode.sessionId, res);

  res.status(200).json({
    message: 'Token refreshed',
  });
});

export const logOutUser = TryCatch(async (req, res) => {
  const userId = req.user._id;
  await revokeRefreshToken(userId);

  res.clearCookie('refreshToken');
  res.clearCookie('csrfToken');
  res.clearCookie('accessToken');

  await redisClient.del(`user:${userId}`);

  res.json({
    message: 'Logged out successfully.',
  });
});

export const forgotPassword = TryCatch(async (req, res) => {
  const { email } = req.body;

  const rateLimitKey = `forgot-password-rate-limit:${req.ip}:${email}`;

  if (await redisClient.get(rateLimitKey)) {
    return res.status(429).json({ message: 'Too many requests, try again later.' });
  }

  // Always respond the same way — don't reveal if email exists
  const user = await User.findOne({ email });

  if (user) {
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetKey = `reset:${resetToken}`;

    await redisClient.set(resetKey, email, { EX: 300 }); // 5 min TTL

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    const subject = 'Reset your password';
    const html = getResetPasswordHtml({ email, token: resetToken });

    await sendMail({ email, subject, html });
  }

  await redisClient.set(rateLimitKey, 'true', { EX: 60 });

  // Same message regardless — prevents email enumeration
  res.json({
    message: 'If an account with that email exists, a reset link has been sent.',
  });
});

export const resetPassword = TryCatch(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  if (!token || !password) {
    return res.status(400).json({ message: 'Please provide all details' });
  }

  const resetKey = `reset:${token}`;
  const email = await redisClient.get(resetKey);

  if (!email) {
    return res.status(400).json({ message: 'Reset link is invalid or has expired' });
  }

  // Delete immediately — one-time use
  await redisClient.del(resetKey);

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await User.findOneAndUpdate(
    { email },
    { password: hashPassword },
    { returnDocument: 'after' }
  );

  if (!user) {
    return res.status(400).json({ message: 'User not found' });
  }

  // Invalidate any active sessions
  await revokeRefreshToken(user._id);

  res.json({ message: 'Password reset successfully. Please log in.' });
});

/** Sign in / sign up with Google ID token (from @react-oauth/google One Tap / button). */
export const googleLogin = TryCatch(async (req, res) => {
  const { credential } = req.body;
  if (!credential) {
    return res.status(400).json({ message: 'Missing Google credential' });
  }

  const client = getGoogleOAuthClient();
  if (!client) {
    return res.status(503).json({ message: 'Google sign-in is not configured on the server' });
  }

  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();
  const email = payload?.email?.toLowerCase()?.trim();
  const sub = payload?.sub;
  const rawName = (payload?.name || payload?.email?.split('@')[0] || 'User').trim();
  const safeName = rawName.length >= 3 ? rawName : `User ${sub?.slice(0, 8) || 'Google'}`;

  if (!email || !sub) {
    return res.status(400).json({ message: 'Google did not return a valid email' });
  }

  let user = await User.findOne({
    $or: [{ googleId: sub }, { email }],
  });

  if (user) {
    if (!user.googleId) {
      user.googleId = sub;
      await user.save();
    }
  } else {
    const randomPassword = await bcrypt.hash(crypto.randomBytes(32).toString('hex'), 10);
    user = await User.create({
      name: safeName,
      email,
      password: randomPassword,
      googleId: sub,
    });
  }

  await generateToken(user._id, res);

  res.status(200).json({
    message: `Welcome ${user.name}`,
    user,
  });
});

export const refreshCSRF = TryCatch(async (req, res) => {
  const userId = req.user._id;
  const newCSRFToken = await generateCSRFToken(userId, res);

  res.json({
    message: 'CSRF token refreshed successfully',
    csrfToken: newCSRFToken,
  });
});

export const adminController = TryCatch(async (req, res) => {
  res.json({ message: 'Hello Admin' });
});
