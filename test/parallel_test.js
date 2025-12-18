const fetch = (...args) =>
    import('node-fetch').then(({ default: fetch }) => fetch(...args));

const TEXT_API = 'http://localhost:3000/send-text';
const AUDIO_API = 'http://localhost:3000/send-audio';

// ---------- TEXT REQUEST ----------
async function sendText(i) {
    const startTime = Date.now();

    const payload = {
        message: `Hello ${i}`,
        targetLanguage: 'es'
    };

    const payloadSize = Buffer.byteLength(JSON.stringify(payload));

    const res = await fetch(TEXT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    const data = await res.json();
    const endTime = Date.now();

    console.log(
        `📝 TEXT ${i} | Time: ${endTime - startTime} ms | Payload: ${payloadSize} bytes | Response: ${data.translatedMessage}`
    );
}

// ---------- AUDIO REQUEST ----------
async function sendAudio(i) {
    const startTime = Date.now();

    const dummyAudio = Buffer.from(`audio-${i}`).toString('base64');
    const payload = { audioData: dummyAudio };
    const payloadSize = Buffer.byteLength(JSON.stringify(payload));

    const res = await fetch(AUDIO_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    await res.json();
    const endTime = Date.now();

    console.log(
        `🔊 AUDIO ${i} | Time: ${endTime - startTime} ms | Payload: ${payloadSize} bytes`
    );
}

// ---------- PARALLEL EXECUTION ----------
async function runParallelTest() {
    console.log('\n🚀 PARALLEL REQUEST TEST STARTED\n');

    const tasks = [];

    for (let i = 1; i <= 5; i++) {
        tasks.push(sendText(i));
        tasks.push(sendAudio(i));
    }

    await Promise.all(tasks);

    console.log('\n✅ PARALLEL TEST COMPLETED');
}

runParallelTest();