import { OrderItems } from "../../../types/orders";
import { productClient } from "../clients/productClient";

export const checkProductGrpc = (orderItems: OrderItems): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    productClient.checkProduct({ orderItems }, (error: any, response: any) => {
      if (error) {
        console.log('grpc getProduct error:', error);
        return reject(error);
      }
      resolve(response.exists);
    })
  })
}