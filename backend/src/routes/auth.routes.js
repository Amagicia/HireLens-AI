import express from 'express';
import { registerUserController } from '../controllers/auth.controller.js';

const router = express.Router();


/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post("/register",registerUserController)

export default router;