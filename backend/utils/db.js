import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';

const MONGO_URL = process.env.MONGO_URL || '';

export const connectDB = async()=>{
    try {
        await mongoose.connect(MONGO_URL).then((data)=>{
            console.log(`Database connected with ${data.connection.host}`);
        })
    } catch (error) {
        console.log(error.message);
        
    }
}
