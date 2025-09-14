import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { checkUserGrpc } from "../grpc/services/userGrpcService";
import { checkProductGrpc } from "../grpc/services/productGrpcService";
import { Order } from "../../types/orders";
import orderService from "../services/orderService";

const createOrder = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {

    const { userId, status, totalAmount, orderItems } = req.body;
    const userExist = await checkUserGrpc(userId);
    if (!userExist) {
      res.status(400).json("User does not exist")
    }

    const productExist = await checkProductGrpc(orderItems[0].productId);

    if (!productExist) {
      res.status(400).json("Product does not exist")
    }

    const order: Order = {
      userId,
      status,
      totalAmount,
      orderItems
    }

    const response = await orderService.createOrder(order);
    
    res.status(response.status).json(response.data);

  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

export default { createOrder };