import * as grpc from '@grpc/grpc-js';
import productService from '../../services/productService';

export const checkProduct = async (call: any, callback: any) => {
  try {
    const orderItems = call.request.orderItems || [];
    const exists = await productService.checkStockAvailability(orderItems);
    callback(null, { exists });
  } catch (error) {
    console.error(error)
    callback({ code: grpc.status.INTERNAL, message: 'Server Error' })
  }
}