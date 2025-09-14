import * as grpc from '@grpc/grpc-js';
import productService from '../../services/productService';

export const checkProduct = async (call: any, callback: any) => {
  try {
    const productId = String(call.request.productId);
    const exists = await productService.getProductById(productId);
    callback(null, { exists });
  } catch (error) {
    console.error(error)
    callback({ code: grpc.status.INTERNAL, message: 'Server Error' })
  }
}