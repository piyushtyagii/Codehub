//create new order

import { catchAsyncError } from "../middleware/catchAsyncError.js";
import {OrderModel} from "../models/order.model.js";

export const newOrder = catchAsyncError(async(data,res,next)=>{
     const order = await OrderModel.create(data);
     res.status(201).json({success:true,order});
})

//getAllOrders
export const getAllOrdersService = async(res)=>{
    const orders = await OrderModel.find().sort({createdAt:-1});
    res.status(201).json({success:true,orders})
}