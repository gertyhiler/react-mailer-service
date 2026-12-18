import { createApp } from './app.js';
const app = createApp();
const port = Number(process.env.PORT ?? 5424);
await app.listen({ port, host: process.env.HOST ?? '127.0.0.1' });
console.log(`Email API: http://127.0.0.1:${port}/docs`);
for (const signal of ['SIGINT', 'SIGTERM'] as const)
  process.once(signal, () => {
    void app.close();
  });
