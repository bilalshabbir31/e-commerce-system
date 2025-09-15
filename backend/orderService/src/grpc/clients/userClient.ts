import path from 'path';
import * as protoLoader from '@grpc/proto-loader';
import * as grpc from '@grpc/grpc-js'

const PROTO_PATH = path.join(__dirname, '../../../../shared/proto/user.proto');

// load proto file
const packageDefinition = protoLoader.loadSync(PROTO_PATH);

// load Grpc file
const grpcObject = grpc.loadPackageDefinition(packageDefinition) as any;
const userPackage = grpcObject.user;

// create Grpc client instance
export const userClient = new userPackage.UserService(
  process.env.AUTH_SERVICE_URL || 'localhost:50051',
  grpc.credentials.createInsecure()
);