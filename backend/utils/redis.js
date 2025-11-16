import Redis from 'ioredis'
import dotenv from 'dotenv'
dotenv.config();

const RedisClient = ()=>{
    if(process.env.REDIS_URL){
        console.log(`Redis Connected`);
        return process.env.REDIS_URL;
    }
    //if not connected properly
    throw new Error("Redis connection failed")
}

export const redis = new Redis(RedisClient());