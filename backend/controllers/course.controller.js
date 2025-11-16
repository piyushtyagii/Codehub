import { catchAsyncError } from "../middleware/catchAsyncError.js";
import { courseModel } from "../models/course.model.js";
import { createCourse, getAllCoursesService } from "../services/course.service.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import cloudinary from "cloudinary";
import { redis } from "../utils/redis.js";
import mongoose from 'mongoose';
import ejs from "ejs";
import path from "path";
import { fileURLToPath } from 'url';
import sendMail from "../utils/sendMail.js";
const _dirname = path.dirname(fileURLToPath(import.meta.url));
import axios from 'axios';
import { notificationModel } from "../models/notification.model.js";
//upload course
export const uploadCourse = catchAsyncError(async (req, res, next) => {
    try {
        const data = req.body;
        const thumbnail = data.thumbnail;

        if (thumbnail) {
            const myCloud = await cloudinary.v2.uploader.upload(thumbnail,
                {
                    folder: "courseThumbnails"
                }
            )
            //update on database
            data.thumbnail = {
                public_id: myCloud.public_id,
                url: myCloud.url
            }
        }
        createCourse(data, res);
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//edit course
export const editCourse = catchAsyncError(async (req, res, next) => {
    try {
        const data = req.body;
        const thumbnail = data.thumbnail;
        const courseId = req.params.id;
        const courseData = await courseModel.findById(courseId);
        if (thumbnail && !thumbnail.startsWith("https")) {//means user uploaded new image
            //first delete previous one
            if (courseData.thumbnail?.public_id) {
                await cloudinary.v2.uploader.destroy(courseData.thumbnail.public_id);
            }
            //add new
            const myCloud = await cloudinary.v2.uploader.upload(thumbnail, {
                folder: "courseThumbnails"
            })
            data.thumbnail = {
                public_id: myCloud.public_id,
                url: myCloud.secure_url
            }
        }
        if (thumbnail?.startsWith("https")) {
            data.thumbnail = {
                public_id: courseData?.thumbnail.public_id,
                url: courseData?.thumbnail.url,
            }
        }
        const course = await courseModel.findByIdAndUpdate(courseId, { $set: data },
            { new: true }
        );

        res.status(201).json({ success: true, course });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


//get single course -- without purchasing
export const getSingleCourse = catchAsyncError(async (req, res, next) => {
    try {
        const courseId = req.params.id;
        const isCacheExist = await redis.get(courseId);
        if (isCacheExist) {
            const course = JSON.parse(isCacheExist);
            res.status(200).json({ success: true, course });
        }
        else {
            const course = await courseModel.findById(req.params.id).select("-courseData.videoUrl -courseData.suggestion -courseData.questions -courseData.links");//if not purchased
            await redis.set(courseId, JSON.stringify(course), "EX", 86400);//1 day in seconds
            res.status(200).json({ success: true, course });
        }

    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
});

//get all courses wihtout purchasing
export const getAllCourses = catchAsyncError(async (req, res, next) => {
    try {

        const courses = await courseModel.find().select("-courseData.videoUrl -courseData.suggestion -courseData.questions -courseData.links");
        res.status(200).json({ success: true, courses });

    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//get course content --only for valid user
export const getCourseByUser = catchAsyncError(async (req, res, next) => {
    try {
        const userCourseList = req.user?.courses;
        const courseId = req.params.id;

        const courseExists = await userCourseList?.find((course) => course.courseId.toString() === courseId.toString());
        //if user had not purchased the course
        if (!courseExists) return next(new ErrorHandler("You are not eligible to access this course", 400));

        const course = await courseModel.findById(courseId);

        const content = course.courseData;

        res.status(200).json({ success: true, content });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//add questions in course
export const addQuestion = catchAsyncError(async (req, res, next) => {
    try {
        const { question, courseId, contentId } = req.body;
        const course = await courseModel.findById(courseId);

        if (!mongoose.Types.ObjectId.isValid(contentId)) {// check for courseData id
            return next(new ErrorHandler("Invalid content id", 400));
        }

        const courseContent = course?.courseData?.find((item) => item._id.equals(contentId));//get the course content

        if (!courseContent) return next(new ErrorHandler("Course content not found", 404));

        const newQuestion = {
            user: req.user,
            question,
            questionReplies: [],
        }

        //add this question to our course content
        courseContent.questions.push(newQuestion);

        await notificationModel.create({
            user: req.user._id,
            title: "New Question",
            message: `You have a new question in ${courseContent.title}`, //particular video
        });

        //save the updated course
        await course?.save();
        res.status(200).json({ success: true, course });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//add answer in course question
export const addAnswer = catchAsyncError(async (req, res, next) => {
    try {
        const { answer, courseId, contentId, questionId } = req.body;
        const course = await courseModel.findById(courseId);


        if (!mongoose.Types.ObjectId.isValid(contentId)) {// check for courseData id
            return next(new ErrorHandler("Invalid content id", 400));
        }

        const courseContent = course?.courseData?.find((item) => item._id.equals(contentId));//get the course content

        if (!courseContent) return next(new ErrorHandler("Course content not found", 404));

        //search question
        const question = courseContent?.questions.find((item) => item._id.equals(questionId));

        if (!question) return next(new ErrorHandler("Question not found", 404));

        const newAnswer = {
            user: req.user,
            answer,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }

        //add answer to course content
        question.questionReplies.push(newAnswer);

        await course?.save();

        if (req.user?._id === question.user._id) { ////logged in user and current question user match,means this is an reply to admin reply to question, not an reply
            //create a notification to admin
            await notificationModel.create({
                user: req.user._id,
                title: "New Question Reply Recieved",
                message: `You have a new Question reply in ${courseContent.title} course`,
            });
        } else {
            const data = {
                name: question.user.name,
                title: courseContent.title,
            }
            const html = await ejs.renderFile(path.join(_dirname, '../mails/questionReply.ejs'), data);

            try {
                await sendMail({
                    email: question.user.email,
                    subject: "New Reply to your Question",
                    template: "questionReply.ejs",
                    data,
                })
            } catch (error) { //otherwise send email to the one who generated the question
                console.log(error.message)
                return next(new ErrorHandler(error.message, 500));
            }
        }
        res.status(200).json({ success: true, course })
    } catch (error) {
        console.log(error.message)
        return next(new ErrorHandler(error.message, 500));
    }
})

//add review in course
export const addReview = catchAsyncError(async (req, res, next) => {
    try {
        const { comment, rating } = req.body;
        const courseId = req.params.id;
        const userCourseList = req.user?.courses;

        const isEnrolled = userCourseList?.some((course) => course.courseId === courseId.toString());

        if (!isEnrolled) return next(new ErrorHandler("You are not eligible to review this course", 400));

        const review = {
            user: req.user,
            comment,
            rating,
        }
        const course = await courseModel.findById(courseId);

        course.reviews.push(review);
        let avg = 0;
        course?.reviews.forEach((rev) => {
            avg += rev.rating;
        })
        if (course) {
            course.ratings = avg / course?.reviews.length;
        }
        await course.save();
        await redis.set(courseId, JSON.stringify(course), "EX", 604800);//7days

        //create a notification to admin to created the course
        await notificationModel.create({
            user: req.user._id,
            title: "New Review",
            message: `You have a new Review in ${course.name} course`,
        });

        res.status(200).json({ success: true, course });

    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


//add replies to the review

export const addReplyToReview = catchAsyncError(async (req, res, next) => {
    try {
        const { comment, courseId, reviewId } = req.body;

        const course = await courseModel.findById(courseId);

        if (!course) return next(new ErrorHandler("Course not found", 404));

        const review = course?.reviews.find((rev) => rev._id.toString() === reviewId);
        if (!review) return next(new ErrorHandler("Review not found", 404));

        const replyData = {
            user: req.user, //use
            comment,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }
        if (!review.reviewReplies) {
            review.reviewReplies = [];
        }
        review.reviewReplies.push(replyData);

        await redis.set(courseId, JSON.stringify(course), "EX", 604800)

        await course.save();

        res.status(200).json({ success: true, course });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})

//get all courses --only for admin
export const getAllCoursesForAdmin = catchAsyncError(async (req, res, next) => {
    try {
        getAllCoursesService(res);
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


//delete course --only for admin
export const deleteCourse = catchAsyncError(async (req, res, next) => {
    try {
        const { id } = req.params;
        const course = await courseModel.findById(id);
        if (!course) {
            return next(new ErrorHandler("Course not found", 404));
        }

        await course.deleteOne();
        redis.del(id);

        res.status(200).json({ success: true, message: "Course deleted successfully" });
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})


//GENERATE VIDEO URL
export const generateVideoUrl = catchAsyncError(async (req, res, next) => {
    try {
        const { videoId } = req.body;
        const response = await axios.post(
            `https://dev.vdocipher.com/api/videos/${videoId}/otp`,
            { ttl: 300 },
            {
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    Authorization: `Apisecret ${process.env.VDOCIPHER_API_SECRET}`,
                },
            }
        )
        res.json(response.data);
    } catch (error) {
        return next(new ErrorHandler(error.message, 500));
    }
})