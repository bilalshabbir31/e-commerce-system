import { OrderItems } from "../../../types/orders";
import logger from "../../config/logger";
import { productClient } from "../clients/productClient";

export const checkProductGrpc = (orderItems: OrderItems): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    productClient.checkProduct({ orderItems }, (error: any, response: any) => {
      if (error) {
        logger.error('grpc getProduct error:', error);
        return reject(error);
      }
      resolve(response.exists);
    })
  })
}