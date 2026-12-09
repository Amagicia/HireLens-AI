import userModel from "../models/user.model.js";




/**
 * @name registerUserController
 * @description Register a new user
 * @access Public
 */
async function registerUserController(req, res) {
    console.log("FRom registerUserController");
    try {
        
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

}

export { registerUserController };