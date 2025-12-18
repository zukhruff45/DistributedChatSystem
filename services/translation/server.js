const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = './translation.proto';
const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef);
const translationPackage = grpcObj.translation;

const server = new grpc.Server();

// Dummy translation logic
const translations = {
    'hello': { 'es': 'hola', 'fr': 'bonjour' },
    'bye': { 'es': 'adios', 'fr': 'au revoir' }
};

server.addService(translationPackage.TranslationService.service, {
    TranslateText: (call, callback) => {
        const { message, targetLanguage } = call.request;
        const translated = translations[message.toLowerCase()]?.[targetLanguage] || message;
        callback(null, { translatedMessage: translated });
    }
});

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
    console.log('Translation gRPC server running on 50051');
    server.start();
});
