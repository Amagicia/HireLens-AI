import express from 'express';
import { registerUserController,loginUserController ,logoutUserController} from '../controllers/auth.controller.js';

const router = express.Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
router.post("/register",registerUserController)

/**
 * @route POST /api/auth/login
 * @description Login  a new user by email and password
 * @access Public
 */
router.post("/login",loginUserController)


/**
 * @route Get /api/auth/logout
 * @description clear token from user cokies and add the token in blacklist
 * @access Public
 */
router.get("/logout",logoutUserController)



export default router;