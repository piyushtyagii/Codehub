import express from 'express';
import { getNotifications, updateNotifications } from '../controllers/notification.controller.js';
import { isAuthenticated } from '../middleware/auth.js'; 
import { authorizeRoles, updateaccessToken } from '../controllers/user.controller.js';

const notifcationRouter = express.Router();

notifcationRouter.get('/getAllNotifications',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getNotifications);
notifcationRouter.put('/updateNotifications/:id',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),updateNotifications)

export default notifcationRouter