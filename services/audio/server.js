const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = './audio.proto';
const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef);
const audioPackage = grpcObj.audio;

const server = new grpc.Server();

server.addService(audioPackage.AudioService.service, {
    ProcessAudio: (call, callback) => {
        const audioData = call.request.audioData;
        // dummy: just echo back
        callback(null, { translatedAudio: audioData });
    }
});

server.bindAsync('0.0.0.0:50052', grpc.ServerCredentials.createInsecure(), () => {
    console.log('Audio gRPC server running on 50052');
    server.start();
});
