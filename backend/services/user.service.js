
import { User } from "../models/user.model.js"
import { redis } from "../utils/redis.js";


//get user by id
export const getUserById = async (id,res) =>{
    const userJson = await redis.get(id);
    if(userJson){
        const user = JSON.parse(userJson);
        res.status(201).json({success:true,user});
    }
}


//get all users
export const getAllUsersService = async(res)=>{
    const users = await User.find().sort({createdAt:-1});
    res.status(201).json({success:true,users})
}

export const updateUserRoleService = async(res,id,role)=>{
    
    const user  = await User.findByIdAndUpdate(id,{role},{new:true});

    res.status(201).json({success:true,user});
}