import userModel from "../models/user.model.js";
import blacklistTokenModel from "../models/blacklist.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const isProd = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
};

/**
 * @name registerUserController
 * @route POST /api/auth/register
 * @description Register a new user, hash password, and issue JWT cookie
 * @access Public
 */
async function registerUserController(req, res) {
    try {
        const username = req.body.username?.trim();
        const email = req.body.email?.trim().toLowerCase();
        const { password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide username, email, and password",
            });
        }

        const existingUser = await userModel.findOne({
            $or: [{ username }, { email }],
        });

        if (existingUser) {
            const conflictField =
                existingUser.username === username ? "Username" : "Email";
            return res.status(400).json({
                success: false,
                message: `${conflictField} already exists`,
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            username,
            password: hashedPassword,
            email,
        });

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, cookieOptions);

        return res.status(201).json({
            success: true,
            message: "Registered user successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
            },
            token,
        });
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
}

/**
 * @name loginUserController
 * @route POST /api/auth/login
 * @description Authenticate an existing user with email and password and issue JWT cookie
 * @access Public
 */
async function loginUserController(req, res) {
    try {
        const email = req.body.email?.trim().toLowerCase();
        const { password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email,
            },
            token,
        });
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
}

/**
 * @name logoutUserController
 * @route GET /api/auth/logout
 * @description Blacklist the active JWT token and clear the authentication cookie
 * @access Public
 */
async function logoutUserController(req, res) {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(400).json({
                success: false,
                message: 'You are not logged in'
            });
        }
        await blacklistTokenModel.create({ token });

        const { maxAge, ...clearCookieOptions } = cookieOptions;
        res.clearCookie("token", clearCookieOptions);

        return res.status(200).json({
            success: true,
            message: "User logged out successfully",
            token
        });
    } catch (error) {
        console.error(error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
}
/**
 * 
 * @name getMeController 
 * @description get the current user details. 
 * @access private 
 */

async function getMeController(req, res) {
    try {
        const user = await userModel.findById(req.user.id).select("-password");
        
        if (!user) {
            return res.status(404).json({ message: 'Not found' });
        }
        return res.status(200).json({
            success: true,
            message: 'User detailed fetched Successfully',
            data: user
        });
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export { registerUserController, loginUserController, logoutUserController ,getMeController};