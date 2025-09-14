import * as grpc from '@grpc/grpc-js';
import userService from '../../services/userService';

export const checkUser = async (call: any, callback: any) => {
  try {
    const userId = Number(call.request.userId);
    console.log("userId getting in server", userId)
    const exists = await userService.findById(userId);
    console.log("existing user in server", exists)
    callback(null, { exists: exists });
  } catch (error) {
    console.error(error)
    callback({ code: grpc.status.INTERNAL, message: 'Server Error' })
  }
}