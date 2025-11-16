import dotenv from 'dotenv';
dotenv.config();
import { redis } from './redis.js';


//parse env variables to integrate with fallback values
    const accessTokenExpire = parseInt(process.env.ACCESS_TOKEN_EXPIRE || '300', 10);
    const refreshTokenExpire = parseInt(process.env.REFRESH_TOKEN_EXPIRE || '1200', 10);

    //options for cookies
    export const accessTokenOptions = {
        expires: new Date(Date.now() + accessTokenExpire * 60 * 1000),//1 hour
        maxAge: accessTokenExpire * 60 *  1000,
        secure:false,
        httpOnly: true,
        sameSite: 'lax',//means you want user to stay logged in after navigations on same site..means backend an d frontend are serving on same site
    };

    export const refreshTokenOptions = {
        expires: new Date(Date.now() + refreshTokenExpire * 24 * 60 * 60 * 1000), //3days
        maxAge: refreshTokenExpire * 24 * 60 * 60 * 1000,
        secure:false,
        httpOnly: true,
        sameSite: 'lax',
    };



//sending a cookie



export const sendToken = (user, statusCode, res) => {
    const accessToken = user.SignAccessToken();
    const refreshToken = user.SignRefreshToken();

    //upload session on redis to maintain cache
    redis.set(user._id,JSON.stringify(user));

    
    // set secure to true in production only
    if (process.env.NODE_ENV === 'production') {
        accessTokenOptions.secure = true;
        refreshTokenOptions.secure = true;
    }

    res.cookie("accessToken", accessToken, accessTokenOptions);
    res.cookie("refreshToken", refreshToken, refreshTokenOptions);

    res.status(statusCode).json({
        success: true,
        user,
        accessToken,
        refreshToken
    })
}