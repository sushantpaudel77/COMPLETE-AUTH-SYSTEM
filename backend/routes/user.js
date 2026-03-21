import express from 'express';
import { loginUser, logOutUser, myProfile, refreshToken, registerUser, verifyOTP, verifyUser } from '../controllers/userController.js';
import { validate } from '../middlewares/validate.js';
import { loginSchema, registerSchema } from '../config/zod.js';
import { isAuth } from '../middlewares/isAuth.js';

const router = express.Router();

router.post('/register', validate(registerSchema), registerUser);
router.get('/verify/:token', verifyUser);
router.post('/login', validate(loginSchema), loginUser);
router.post('/verify', verifyOTP);
router.get('/me', isAuth, myProfile)
router.post('/refresh', refreshToken);
router.post('/logout', isAuth, logOutUser);

export default router;
