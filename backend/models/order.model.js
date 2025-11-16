import mongoose from 'mongoose';

const orderSchema = mongoose.Schema({
    courseId:{
        type:String,
        required:true,
    },
    userId:{
        type:String, //we will send it from frontend as a string
        required:true,
    },
    payment_info:{
        type:Object,
        //required:true,
    }


},{timestamps:true})

export const OrderModel = mongoose.model("Order",orderSchema)