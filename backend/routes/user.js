import express from 'express';
import {
  loginUser,
  logOutUser,
  myProfile,
  refreshCSRF,
  refreshToken,
  registerUser,
  verifyOTP,
  verifyUser,
  forgotPassword,
  resetPassword,
  adminController,
  googleLogin,
} from '../controllers/userController.js';
import { validate } from '../middlewares/validate.js';
import { loginSchema, registerSchema } from '../config/zod.js';
import { authorizedAdmin, isAuth } from '../middlewares/isAuth.js';
import { verifyCSRFToken } from '../config/csrfMiddleware.js';

const router = express.Router();

router.post('/register', validate(registerSchema), registerUser);
router.post('/auth/google', googleLogin);
router.get('/verify/:token', verifyUser);
router.post('/login', validate(loginSchema), loginUser);
router.post('/verify', verifyOTP);
router.get('/me', isAuth, myProfile);
router.post('/refresh', refreshToken);
router.post('/logout', isAuth, verifyCSRFToken, logOutUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);
router.post('/refresh-csrf', isAuth, refreshCSRF);
router.get('/admin', isAuth, authorizedAdmin, adminController);

export default router;
