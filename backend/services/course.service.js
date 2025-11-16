import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { courseModel } from "../models/course.model.js";

export const createCourse = catchAsyncError(async(data,res)=>{
    const course = await courseModel.create(data);
    console.log("course created");
    res.status(201).json({success:true,course});
})

//get all courses --only for admin
export const getAllCoursesService = async(res)=>{
    const courses = await courseModel.find().sort({createdAt:-1});
    res.status(201).json({success:true,courses})
}
