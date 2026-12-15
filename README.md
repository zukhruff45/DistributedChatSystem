# Distributed Chat System (gRPC Microservices)

A small distributed-systems project that shows how a chat app can be split into **independent microservices** that talk to each other over **gRPC**, behind a single **REST API gateway**.

## Architecture

```
Frontend (index.html)
      │  REST (JSON)
      ▼
API Gateway  – Express, port 3000
      │  gRPC
      ├──► Translation Service – port 50051  (translates text messages)
      └──► Audio Service       – port 50052  (processes voice messages)
```

- **API Gateway** (`api-gateway/index.js`) – exposes `POST /send-text` and `POST /send-audio` and forwards each call to the right service.
- **Translation Service** (`services/translation`) – gRPC service defined in `translation.proto` (demo dictionary: English → Spanish / French).
- **Audio Service** (`services/audio`) – gRPC service defined in `audio.proto` (demo: echoes the audio bytes back).
- **Load test** (`test/parallel_test.js`) – sends many text and audio requests in parallel and logs response time and payload size.

## Tech Stack
Node.js, Express.js, gRPC (`@grpc/grpc-js`, Protocol Buffers), HTML/JavaScript

## Run Locally

```bash
npm install
cd services/translation && node server.js    # terminal 1
cd services/audio && node server.js          # terminal 2
cd api-gateway && node index.js              # terminal 3
node test/parallel_test.js                   # terminal 4 (optional load test)
```
Then open `frontend/index.html` in the browser.
