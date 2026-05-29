import http from 'http';
import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { createSocketServer } from './socket/index.js';

async function main() {
  await connectDatabase();
  const app = createApp();
  const server = http.createServer(app);
  const io = createSocketServer(server, env.corsOrigins);
  app.set('io', io);
  server.listen(env.port, () => console.log(`Laddu Live API listening on :${env.port}`));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
