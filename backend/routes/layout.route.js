import express from 'express';
import { isAuthenticated } from '../middleware/auth.js';
import { authorizeRoles, updateaccessToken } from '../controllers/user.controller.js';
import { createLayout, editLayout, getLayoutByType } from '../controllers/layout.controller.js';


const layoutRouter = express.Router();

layoutRouter.post("/createLayout",updateaccessToken,isAuthenticated,authorizeRoles("Admin"),createLayout);
layoutRouter.put("/editLayout",updateaccessToken,isAuthenticated,authorizeRoles("Admin"),editLayout);
layoutRouter.get("/getLayout/:type",getLayoutByType);

export default layoutRouter;