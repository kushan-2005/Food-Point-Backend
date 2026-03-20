import express from 'express';
import { registerUser, loginUser } from '../controller/adminAuthController.js';

const router = express.Router();

// Route for user registration: POST /auth/register
router.post('/register', registerUser);

// Route for user login: POST /auth/login
router.post('/login', loginUser);
router.get('/test', (req, res) => res.json({ message: "Admin API Working" }));

export default router;