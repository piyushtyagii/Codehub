import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import { courseModel } from "../models/course.model.js";
import { OrderModel } from "../models/order.model.js";
import { User } from "../models/user.model.js";
import { generateLast12MonthsData } from "../utils/analytics.generator.js";


//get users analytics --only for admin
export const getUsersAnalytics = catchAsyncError(async(req,res,next)=>{
    try{
        const users = await generateLast12MonthsData(User);

        res.status(200).json({success:true,users});
    }catch(error){
        return next(new ErrorHandler(error.message,500));
    }
})

//get courses analytics --only for admin
export const getCoursesAnalytics = catchAsyncError(async(req,res,next)=>{
    try{
        const courses = await generateLast12MonthsData(courseModel);

        res.status(200).json({success:true,courses});
    }catch(error){
        return next(new ErrorHandler(error.message,500));
    }
})

//get orders analytics --only for admin
export const getOrdersAnalytics = catchAsyncError(async(req,res,next)=>{
    try{
        const orders = await generateLast12MonthsData(OrderModel);

        res.status(200).json({success:true,orders});
    }catch(error){
        return next(new ErrorHandler(error.message,500));
    }
})