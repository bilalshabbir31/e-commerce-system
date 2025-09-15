import path from 'path';
import * as protoLoader from '@grpc/proto-loader';
import * as grpc from '@grpc/grpc-js'

const PROTO_PATH = path.join(__dirname, '../../../../shared/proto/product.proto');

// load proto file
const packageDefinition = protoLoader.loadSync(PROTO_PATH);

// load Grpc file
const grpcObject = grpc.loadPackageDefinition(packageDefinition) as any;
const productPackage = grpcObject.product;

// create Grpc client instance
export const productClient = new productPackage.ProductService(
  process.env.AUTH_SERVICE_URL || 'localhost:50052',
  grpc.credentials.createInsecure()
);