import dotenv from 'dotenv'
import jwt from 'jsonwebtoken';
dotenv.config();
import mongoose from "mongoose";
const emailRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //used to validate email
import bcrypt from 'bcryptjs';

export const UserSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please write your name"],
    },
    email:{
        type:String,
        required:[true,"Please write your email"],
        validate:{
            validator : function (value){
                return emailRegexPattern.test(value);
            },
            message:"Please enter a valid email"
        },
        unique:true,
    },
    password:{
        type:String,
        minlength:[6,"Password must be at least 6 characters"],
        select:false,//by default,this field will not be returned when anyone tries to get any user
    },
    avatar:{
        public_id:String,
        url:String,
    },
    role:{
        type:String,
        default:'User'
    },
    isVerified:{
        type:Boolean,
        default:false,
    },
    courses:[{
        courseId : {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Course"
        },
    }],
},{timestamps:true})

//Sign access token ,it will expire after 5 minuts and whenever user refreshes the page,we generate a new access token using refreshtoken
UserSchema.methods.SignAccessToken = function(){
    return jwt.sign({id:this._id},process.env.ACCESS_TOKEN || '',{expiresIn:"5m"});
}
UserSchema.methods.SignRefreshToken = function(){
    return jwt.sign({id:this._id},process.env.REFRESH_TOKEN || '',{expiresIn:"3d"});
}

//compare password
UserSchema.methods.comparePassword = async function(enteredPassword){
    return bcrypt.compare(enteredPassword,this.password);
}
export const User = mongoose.model('User',UserSchema)

