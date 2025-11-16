import express from 'express'
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors'
import { v2 as cloudinary } from 'cloudinary'
import { connectDB } from './utils/db.js';
import { ErrorMiddleware } from './middleware/error.js'
import userRouter from './routes/user.route.js'
import courseRouter from './routes/course.route.js';
import orderRouter from './routes/order.route.js';
import notifcationRouter from './routes/notification.route.js';
import analyticsRouter from './routes/analytics.route.js';
import layoutRouter from './routes/layout.route.js';
import http from 'http'
import { initSocketServer } from './socketServer.js';
import {rateLimit} from "express-rate-limit"


cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

const app = express();
const server=http.createServer(app);


//api request limit
/**
 * const limiter=rateLimit({
    windowMs:15*60*1000,//15 minutes
    max:100,//limit each IP to 100 requests per 15 minutes
    standardHeaders:'draft-7',
    legacyHeaders:false

})
 * 
 */

app.use(express.json({ limit: "50mb" }));//to limit the input in request

app.use(cookieParser());

app.use(cors({
    origin:['http://localhost:3000'],
    credentials:true,
}))

app.get("/test", (req, res, next) => {
    res.status(201).json({
        success: true,
        message: "Server is running fine"
    })
})
app.use((req, res, next) => {
    console.log("Cookies sent in request:", req.cookies);
    next();
});

app.use('/api/v1', userRouter, courseRouter, orderRouter, notifcationRouter, analyticsRouter, layoutRouter);
app.use((req, res, next) => { //error handler for invalid route
    const err = new Error(`Route ${req.originalUrl} not found`);
    err.statusCode = 404;
    next(err); //pass the error to error handling middleware
})
//app.use(limiter);//rate limiting middleware
app.use(ErrorMiddleware);//error handling middleware

initSocketServer(server);
server.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
    connectDB();
})

