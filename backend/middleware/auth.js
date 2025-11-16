import dotenv from 'dotenv';
dotenv.config();
import jwt from "jsonwebtoken";
import ErrorHandler from "../utils/ErrorHandler.js";
import { catchAsyncError } from "./catchAsyncError.js";
import { redis } from '../utils/redis.js';


//authenticated user
export const isAuthenticated = catchAsyncError(async(req,res,next)=>{
    const accessToken = req.cookies.accessToken;
    if(!accessToken){
        return next(new ErrorHandler("Please login to access this resource",400));
    }

    const decoded = await jwt.verify(accessToken,process.env.ACCESS_TOKEN); //for accessToken ..secret which we have used is ACCESS_TOKEN
    if(!decoded){
        return next(new ErrorHandler("Access token is not valid",400));
    }

    const user =await redis.get(decoded.id);//from cache
    if(!user){
        return next(new ErrorHandler("Please login to access this resource",400));
    }
    req.user = JSON.parse(user);
    next();
})