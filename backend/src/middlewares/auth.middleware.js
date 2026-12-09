import jwt from "jsonwebtoken";
import blacklistTokenModel from "../models/blacklist.model.js";

async function authUser(req, res,next) {
    try {
        const token = req.cookies.token

        if(!token){
            return res.status(401).json({
                success: false,
                message: 'Token not provided',
            });
        }
        const isBlackListed = await blacklistTokenModel.findOne({token})
        if(isBlackListed){
            return res.status(401).json({
                success: false,
                message: 'This token is invalid'
            });
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        req.user=decoded
        next()
    } catch (error) {
        console.error(error);
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
}
export default authUser;