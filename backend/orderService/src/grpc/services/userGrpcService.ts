import { userClient } from '../clients/userClient';

export const checkUserGrpc = (userId: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    userClient.CheckUser({ userId }, (error: any, response: any) => {
      if (error) {
        console.log('grpc CheckUser error:', error);
        return reject(error);
      }
      resolve(response.exists);
    })
  })
}