import jwt from 'jsonwebtoken'
import { User } from '../models/User.js';

export const isAuth = async(req,res,next) => {
    try {
        const token = req.cookies.token;

        if(!token) return res.status(403).json({
            message:"Please Login",
        });

        const decodeData = jwt.verify(token, process.env.jwt_secret);

        if(!decodeData) return res.status(403).json({
            message:"token expired",
        });

        req.user = await User.findById(decodeData.id);

        next();

    } catch (error) {
        res.status(500).json({
            message:"Please Login",
        });
        
    }
};