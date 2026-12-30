import ApiError from "../utils/ApiError.js";
import {config} from "../config/config.js";
import jwt from "jsonwebtoken";

export const protect = (req,res,next) => {
    const token = req.cookies.token;
    if(!token){
        return next(new ApiError(401,"Not authorized"))
    }
    try {
        const decoded = jwt.verify(token,config.JWT_SECRET);
        req.userId = decoded.userId;
        next()
        
    } catch (error) {
        return new ApiError(401,"Invalid token")
        
    }
}