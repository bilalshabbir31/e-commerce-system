import * as grpc from '@grpc/grpc-js';
import productService from '../../services/productService';
import logger from '../../config/logger';

export const checkProduct = async (call: any, callback: any) => {
  try {
    const orderItems = call.request.orderItems || [];
    const exists = await productService.checkStockAvailability(orderItems);
    callback(null, { exists });
  } catch (error) {
    logger.error(error)
    callback({ code: grpc.status.INTERNAL, message: 'Server Error' })
  }
}