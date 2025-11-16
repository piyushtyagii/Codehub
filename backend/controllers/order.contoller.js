import ejs from "ejs";
import path from "path";
import { fileURLToPath } from 'url';
import sendMail from "../utils/sendMail.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import { User } from "../models/user.model.js";
import {redis} from "../utils/redis.js"
import { courseModel } from "../models/course.model.js";
import { getAllOrdersService, newOrder } from "../services/order.services.js";
import { notificationModel } from "../models/notification.model.js";
const _dirname = path.dirname(fileURLToPath(import.meta.url));
import dotenv from 'dotenv';
dotenv.config();
import Stripe from "stripe";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
//create order
export const createOrder = catchAsyncError(async (req, res, next) => {
    try {
        const { courseId, payment_info } = req.body;

        if(payment_info){
            if("id" in payment_info){
                const paymentIntentId = payment_info.id;
                const paymentIntent = await stripe.paymentIntents.retrieve(
                    paymentIntentId
                )
                if(paymentIntent.status !== "succeeded"){
                    return next(new ErrorHandler("Payment not authorized",400))
                }
            }
        }

        const user = await User.findById(req.user._id);
        const isAlreadyPurchased = user?.courses.find((course) =>
            course.courseId.toString() === courseId.toString()
        )

        if (isAlreadyPurchased) {
            return next(new ErrorHandler("You have already purchased this course", 400));
        }

        const course = await courseModel.findById(courseId);
        if (!course) {
            return next(new ErrorHandler("Course not found", 400));
        }

        const data = {
            courseId: course._id,
            userId: user._id,
            payment_info
        };


        const mailData = {
            order: {
                _id: course._id.toString().slice(0, 6),
                name: course.name,
                price: course.price,
                date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
            }
        }
        const html = await ejs.renderFile(path.join(_dirname, '../mails/orderConfirmation.ejs'), { order: mailData.order });

        try {
            if (user) {
                await sendMail({
                    email: user.email,
                    subject: "Order Confirmation - CodeHub",
                    template: "orderConfirmation.ejs",
                    data: mailData
                })
            }
        } catch (error) {
            return next(new ErrorHandler(error.message, 500));
        }

        user?.courses.push({ courseId: course._id });//add course to user course list
        await redis.set(req.user?._id,JSON.stringify(user));
        await user.save();

        //notfication to admin
        await notificationModel.create({
            user: user._id,
            title: "New Order",
            message: `You have a new Order from ${course.name} course`,
        });

        course.purchased = course.purchased + 1;
        await course.save();
        newOrder(data, res, next);


    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


//get all order --only for admin
export const getAllOrders = catchAsyncError(async (req, res, next) => {
    try {
        getAllOrdersService(res);
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

// send stripe publishable key
export const sendStripePublishableKey = catchAsyncError(async (req, res) => {
    res.status(200).json({
        publishablekey: process.env.STRIPE_PUBLISHABLE_KEY
    })
});

//NEW PAYMENT
export const newPayment = catchAsyncError(async (req, res, next) => {
    try {
        const myPayment = await stripe.paymentIntents.create({
            amount: req.body.amount,
            currency: "USD",
            metadata: {
                company: "Codehub"
            },
            automatic_payment_methods: {
                enabled: true,
            }
        })
        res.status(201).json({ success: true, client_secret: myPayment.client_secret })
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})