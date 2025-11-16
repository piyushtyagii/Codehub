import express from 'express'
import {activateUser, authorizeRoles, deleteUser, getAllUsers, getUserInfo, loginUser, logoutUser, registerUser, socialAuth, updateaccessToken, updateProfilePicture, updateUserInfo, updateUserPassword, updateUserRole} from '../controllers/user.controller.js'
import { isAuthenticated } from '../middleware/auth.js'; 
const userRouter = express.Router();

userRouter.post('/registration',registerUser);
userRouter.post('/activation',activateUser);
userRouter.post('/login',loginUser);
userRouter.post('/logout',isAuthenticated,logoutUser);
userRouter.get('/refreshToken',updateaccessToken);
userRouter.get('/me',isAuthenticated,getUserInfo);
userRouter.post('/socialAuth',socialAuth);
userRouter.put('/updateUserInfo',updateaccessToken,isAuthenticated,updateUserInfo);
userRouter.post('/updatePassword',updateaccessToken,isAuthenticated,updateUserPassword);
userRouter.post('/updateProfilePicture',updateaccessToken,isAuthenticated,updateProfilePicture);
userRouter.get('/getAllUsers',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getAllUsers);
userRouter.put('/updateUserRole',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),updateUserRole);
userRouter.delete('/deleteUser/:id',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),deleteUser);

export default userRouter;