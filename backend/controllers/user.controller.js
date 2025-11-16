import { User } from "../models/user.model.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import { catchAsyncError } from "../middleware/catchAsyncError.js";
import ejs from "ejs";
import path from "path";
import sendMail from "../utils/sendMail.js";
import { fileURLToPath } from 'url';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { accessTokenOptions, refreshTokenOptions, sendToken } from "../utils/jwt.js";
import { redis } from "../utils/redis.js";
import { getAllUsersService, getUserById, updateUserRoleService } from "../services/user.service.js";
import cloudinary from 'cloudinary';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

//register user
export const registerUser = catchAsyncError(async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: "Please fill all the fields" })
        }

        const userExists = await User.findOne({ email: email });
        if (userExists) {
            return next(new ErrorHandler("User already exists", 400)); //passes the control to the error handler(with 4 params one is err) which we set app.use() int index.js
        }

        const genSalt = bcrypt.genSaltSync(10);
        const hashPassword = await bcrypt.hash(password, genSalt);

        const newUser = { name: name, email: email, password: hashPassword }; //object only to generate token

        //token generation
        const activationCode = Math.floor(1000 + Math.random() * 9000).toString();//otp
        const token = jwt.sign({ newUser, activationCode }, process.env.JWT_SECRET, { expiresIn: "5m" });//we send the whole user details as payload as well as activationCode

        //email for activation code
        const data = { user: { name: newUser.name }, activationCode };
        const html = await ejs.renderFile(path.join(__dirname, "../mails/activation.mail.ejs"), data);

        try {
            await sendMail({
                email: email,
                subject: "Activate your account",
                template: "activation.mail.ejs",
                data
            })
            res.status(201).json({
                success: true,
                message: `Please check your email : ${email} to activate your account`,
                activationToken: token,
            })
        } catch (error) {
            return next(new ErrorHandler(error.message, 400));
        }
    } catch (error) {
        return next(new ErrorHandler(error.message, 500))
    }
})


//activate user using activationcode

export const activateUser = catchAsyncError(async (req, res, next) => {
    try {
        const { activationCode, activationToken } = req.body;

        const user = jwt.verify(activationToken, process.env.JWT_SECRET);

        if (user.activationCode != activationCode) { //validate code
            return next(new ErrorHandler("Invalid activation code", 400));
        }
        //if activation code is correct,save user to db
        const { name, email, password } = user.newUser;


        const newUser = await User.create({
            name,
            email,
            password
        });
        if (newUser) {
            res.status(200).json({ success: true, message: "User created successfully" });
        }

    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }

})

//login user
export const loginUser = catchAsyncError(async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) return next(new ErrorHandler("Please fill all the fields", 400));

        const user = await User.findOne({ email }).select("+password");
        if (!user) return next(new ErrorHandler("Invalid email or password", 400));

        const isPasswordMactch = await bcrypt.compare(password, user.password);

        if (!isPasswordMactch) return next(new ErrorHandler("Invalid email or password", 400));

        sendToken(user, 200, res); //sending a cookie
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


export const logoutUser = catchAsyncError(async (req, res, next) => {
    try {
        res.cookie("accessToken", "", { maxAge: 1 });
        res.cookie("refreshToken", "", { maxAge: 1 });
        const userID = req.user?._id || "";
        if (userID) {
            await redis.del(userID);
        }

        res.status(200).json({ success: true, message: "User logged out successfully" });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


//validate user roles
export const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user?.role || '')) {
            return next(new ErrorHandler(`Role: ${req.user?.role || ''} is not allowed to access this resource`, 403));
        }
        next();
    }
}

//update accessToken ,coz it expires after every 5 minutes
export const updateaccessToken = catchAsyncError(async (req, res, next) => {
    try {
        const refreshTokenfromReq = req.cookies.refreshToken;
        const decoded = jwt.verify(refreshTokenfromReq, process.env.REFRESH_TOKEN);

        const message = 'Could not refresh token';
        if (!decoded) return next(new ErrorHandler(message, 400));

        const session = await redis.get(decoded.id);

        if (!session) {
            return next(new ErrorHandler("Please login to access this resource", 400));
        }

        const user = JSON.parse(session);

        const accessToken = jwt.sign({ id: user._id }, process.env.ACCESS_TOKEN, { expiresIn: "1h" });
        const refreshToken = jwt.sign({ id: user._id }, process.env.REFRESH_TOKEN, { expiresIn: "3d" });

        req.user = user;

        res.cookie("accessToken", accessToken, accessTokenOptions);
        res.cookie("refreshToken", refreshToken, refreshTokenOptions);

        await redis.set(user._id,JSON.stringify(user),"EX",86400);//1 day in seconds
        next();

    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//get user info
export const getUserInfo = catchAsyncError(async (req, res, next) => {
    try {
        const userId = req.user._id;
        getUserById(userId, res);
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});


//social auth
export const socialAuth = catchAsyncError(async (req, res, next) => {
    try {
        const { email, name, avatar } = req.body;
        const user = await User.findOne({ email });
        //if user does not exists then create
        if (!user) {
            const newUser = await User.create({ name, email, avatar });
            sendToken(newUser, 200, res);
        }
        else {
            sendToken(user, 200, res);
        }
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//update user info
export const updateUserInfo = catchAsyncError(async (req, res, next) => {
    try {
        const { name } = req.body;

        const userId = req.user?._id;//from isAuthenticated middleware
        const user = await User.findById(userId);

        if (name && user) {
            user.name = name;
        }

        await user?.save();
        await redis.set(userId, JSON.stringify(user));

        res.status(200).json({ success: true, user });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }

})


//update user password
export const updateUserPassword = catchAsyncError(async (req, res, next) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const user = await User.findById(req.user?._id).select("+password");

        if (!oldPassword || !newPassword) {
            return next(new ErrorHandler("Please fill all the fields", 400));
        }

        if (user?.password === undefined) { //user created with social auth
            return next(new ErrorHandler("Invalid user", 400))
        }

        const isPasswordMatch = await user.comparePassword(oldPassword);
        if (!isPasswordMatch) {
            return next(new ErrorHandler("Invalid old password", 400));
        }
        user.password = bcrypt.hashSync(newPassword, 10);
        await user.save();
        await redis.set(user._id, JSON.stringify(user));
        res.status(200).json({ success: true, message: "Password updated successfully", user });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));

    }
})

//update profile picture

export const updateProfilePicture = catchAsyncError(async (req, res, next) => {

    try {
        const { avatar } = req.body;
        const userId = req.user?._id;
        const user = await User.findById(userId);

        if (avatar && user) {
            if (user?.avatar?.public_id) {
                //first delete previous avatar from cloudinary
                await cloudinary.v2.uploader.destroy(user.avatar.public_id);
                const mycloud = await cloudinary.v2.uploader.upload(avatar, { folder: "avatars", width: 150 });
                user.avatar = {
                    public_id: mycloud.public_id,
                    url: mycloud.secure_url,
                }
            }
            else {
                const mycloud = await cloudinary.v2.uploader.upload(avatar, { folder: "avatars", width: 150 });
                user.avatar = {
                    public_id: mycloud.public_id,
                    url: mycloud.secure_url,
                }
            }
            await user.save();
        await redis.set(user._id,JSON.stringify(user));
        res.status(200).json({success:true,user});
        }
        res.status(400).json({success:false,messsage:"Avatar not found"});
        
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }

})

//get all users -- only for admin
export const getAllUsers = catchAsyncError(async(req,res,next)=>{
    try {
        getAllUsersService(res);
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

///update user role -- only for admin
export const updateUserRole = catchAsyncError(async(req,res,next)=>{
    try {
        const {email,role} = req.body;
        const user = await User.findOne({email});
        console.log(user);
            if(!user){return next(new ErrorHandler("User doesn't exist"));}
            const id=user._id;
       const updatedUser  = await User.findByIdAndUpdate(id,{role},{new:true});
       
           res.status(201).json({success:true,updatedUser});
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//delete user --only for admin
export const deleteUser = catchAsyncError(async(req,res,next)=>{
    try {
        const {id} = req.params;
        const user = await User.findById(id);
        if(!user){
            return next(new ErrorHandler("User not fount",404));
        }
       
        await user.deleteOne({id});
        await redis.del(id);

        res.status(200).json({success:true,message:"User deleted successfully"})
        
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})