import express from 'express';
import { isAuthenticated } from '../middleware/auth.js';
import { authorizeRoles, updateaccessToken } from '../controllers/user.controller.js';
import { getCoursesAnalytics, getOrdersAnalytics, getUsersAnalytics } from '../controllers/analytics.controller.js';

const analyticsRouter = express.Router();

analyticsRouter.get('/getUsersAnalytics',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getUsersAnalytics);
analyticsRouter.get('/getCoursesAnalytics',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getCoursesAnalytics);
analyticsRouter.get('/getOrdersAnalytics',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getOrdersAnalytics);

export default analyticsRouter;