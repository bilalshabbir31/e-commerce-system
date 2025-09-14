import { productClient } from "../clients/productClient";

export const checkProductGrpc = (productId: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    productClient.checkProduct({ productId }, (error: any, response: any) => {
      if (error) {
        console.log('grpc getProduct error:', error);
        return reject(error);
      }
      resolve(response.exists);
    })
  })
}