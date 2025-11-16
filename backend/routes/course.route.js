import express from 'express';
import { isAuthenticated } from '../middleware/auth.js';
import { authorizeRoles, updateaccessToken } from '../controllers/user.controller.js';
import { editCourse, getAllCourses, getCourseByUser, getSingleCourse, uploadCourse, addQuestion, addAnswer, addReview, addReplyToReview, getAllCoursesForAdmin, deleteCourse, generateVideoUrl } from '../controllers/course.controller.js';

const courseRouter = express.Router();

courseRouter.post('/createCourse',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),uploadCourse); //only admin is permitted to CREATE A COURSE
courseRouter.put('/editCourse/:id',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),editCourse);
courseRouter.get('/getCourse/:id',getSingleCourse);//without purchasing
courseRouter.get('/getAllCourses',getAllCourses);//without purchasing
courseRouter.get('/getCourseContent/:id',updateaccessToken,isAuthenticated,getCourseByUser);//after purchasing
courseRouter.put('/addQuestion',updateaccessToken,isAuthenticated,addQuestion)
courseRouter.put('/addAnswer',updateaccessToken,isAuthenticated,addAnswer);
courseRouter.put('/addReview/:id',updateaccessToken,isAuthenticated,addReview);
courseRouter.put('/addReplyToReview',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),addReplyToReview)
courseRouter.get('/getAllCoursesForAdmin',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getAllCoursesForAdmin)
courseRouter.post('/getVdoCipherOTP',generateVideoUrl)
courseRouter.delete('/deleteCourse/:id',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),deleteCourse)

export default courseRouter;