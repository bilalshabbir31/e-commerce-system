import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { checkUserGrpc } from "../grpc/services/userGrpcService";
import { checkProductGrpc } from "../grpc/services/productGrpcService";
import { Order } from "../../types/orders";
import orderService from "../services/orderService";
import { publishEvent } from "../../../shared/kafka/producer";
import { ORDER_CREATED_EVENT } from "../../../shared/kafka/topics";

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

    const productExist = await checkProductGrpc(orderItems);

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

    const productIds = orderItems.map((item: any) => ({
      [item.productId]: item.quantity
    }));

    // Publish Event
    await publishEvent(ORDER_CREATED_EVENT, { productIds });

    res.status(response.status).json(response.data);
  } catch (error) {
    return res.status(500).json("Internal Server Error");
  }
}

export default { createOrder };