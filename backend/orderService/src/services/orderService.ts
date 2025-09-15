import { OrderStatus } from "@prisma/client";
import { Order } from "../../types/orders";
import Prisma from "../config/prisma";

const createOrder = async (order: Order) => {
  try {
    await Prisma.order.create({
      data: {
        userId: order.userId,
        status: order.status as OrderStatus,
        totalAmount: order.totalAmount,
        orderItems: {
          create: order.orderItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice
          }))
        }
      }
    });

    return { status: 201, data: { message: "Order created successfully" } };

  } catch (error) {
    return { status: 500, data: { message: "Internal server error" } };

  }
}

const orderService = { createOrder };

export default orderService;