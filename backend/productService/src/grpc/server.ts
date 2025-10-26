import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';
import { checkProduct } from './handlers/productHandler';
import logger from '../config/logger';

const PROTO_PATH = path.join(__dirname, '../../../shared/proto/product.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const grpcObject = grpc.loadPackageDefinition(packageDefinition) as any;
const productPackage = grpcObject.product;

export const startGrpcServer = () => {
  const server = new grpc.Server();

  server.addService(productPackage.ProductService.service, {
    CheckProduct: checkProduct
  });

  server.bindAsync('0.0.0.0:50052', grpc.ServerCredentials.createInsecure(), () => {
    logger.info('🚀 gRPC Server running on port 50052');
  })
}