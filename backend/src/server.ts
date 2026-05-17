import dotenv from 'dotenv';
dotenv.config();

import app from './app';
import http from 'http';
import { connectDB } from './config/db.config';

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();
  const server = http.createServer(app);
  server.listen(PORT, () => {

    console.log(`Backend listening on port ${PORT}`);
  });
}

start().catch((err) => {

  console.error('Failed to start server', err);
  process.exit(1);
});
