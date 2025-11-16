import express from 'express';
import { isAuthenticated } from '../middleware/auth.js';
import { createOrder, getAllOrders, newPayment, sendStripePublishableKey } from '../controllers/order.contoller.js';
import { authorizeRoles, updateaccessToken } from '../controllers/user.controller.js';

const orderRouter=express.Router();

orderRouter.post('/createOrder',updateaccessToken,isAuthenticated,createOrder);
orderRouter.get('/getAllOrders',updateaccessToken,isAuthenticated,authorizeRoles("Admin"),getAllOrders);
orderRouter.get('/payment/stripepublishablekey',sendStripePublishableKey);
orderRouter.post('/payment',updateaccessToken,isAuthenticated,newPayment);

export default orderRouter;