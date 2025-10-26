import * as grpc from '@grpc/grpc-js';
import userService from '../../services/userService';
import logger from '../../config/logger';

export const checkUser = async (call: any, callback: any) => {
  try {
    const userId = Number(call.request.userId);
    const exists = await userService.findById(userId);
    callback(null, { exists: exists });
  } catch (error) {
    logger.error(error)
    callback({ code: grpc.status.INTERNAL, message: 'Server Error' })
  }
}