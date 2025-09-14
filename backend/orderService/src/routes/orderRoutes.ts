import { Router } from "express";
import { createOrderValidator } from "../validators/orderValidator";
import controller from "../controller/orderController";
import { validateToken } from '../../../shared/middlewares/auth';

const orderRouter = Router();

orderRouter.use(validateToken)
orderRouter.post("/create", createOrderValidator, controller.createOrder);

export default orderRouter;