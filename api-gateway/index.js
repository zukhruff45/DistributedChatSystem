const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');           // <-- CORS middleware
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const app = express();
app.use(bodyParser.json());
app.use(cors());  // <-- allow all origins

const PORT = 3000;

// ------------------- Translation gRPC -------------------
const translationProto = protoLoader.loadSync('../services/translation/translation.proto', {});
const translationPackage = grpc.loadPackageDefinition(translationProto).translation;
const translationClient = new translationPackage.TranslationService(
    'localhost:50051',
    grpc.credentials.createInsecure()
);

// ------------------- Audio gRPC -------------------
const audioProto = protoLoader.loadSync('../services/audio/audio.proto', {});
const audioPackage = grpc.loadPackageDefinition(audioProto).audio;
const audioClient = new audioPackage.AudioService(
    'localhost:50052',
    grpc.credentials.createInsecure()
);

// ------------------- REST API: Send Text -------------------
app.post('/send-text', (req, res) => {
    const { message, targetLanguage } = req.body;

    translationClient.TranslateText({ message, targetLanguage }, (err, response) => {
        if (err) return res.status(500).send(err);
        res.json({ translatedMessage: response.translatedMessage });
    });
});

// ------------------- REST API: Send Audio -------------------
app.post('/send-audio', (req, res) => {
    const { audioData } = req.body;               // base64 string from client
    const audioBuffer = Buffer.from(audioData, 'base64'); // convert to bytes for gRPC

    audioClient.ProcessAudio({ audioData: audioBuffer }, (err, response) => {
        if (err) return res.status(500).send(err);
        // convert gRPC bytes back to base64 for REST response
        res.json({ translatedAudio: response.translatedAudio.toString('base64') });
    });
});

// ------------------- Start API Gateway -------------------
app.listen(PORT, () => {
    console.log(`API Gateway running on http://localhost:${PORT}`);
});
