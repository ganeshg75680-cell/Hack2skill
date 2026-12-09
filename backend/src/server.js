import app from './app.js';
import { env } from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';
import { logger } from './utils/logger.js';

const server = app.listen(env.port, () => {
  logger.info(`FindIt AI backend listening on http://localhost:${env.port}`, {
    environment: env.nodeEnv,
    corsOrigin: env.frontendUrl,
  });
  connectDB();
});

const shutdown = async (signal) => {
  logger.info(`Received ${signal}. Shutting down gracefully...`);
  await disconnectDB();
  server.close(() => {
    logger.info('HTTP server closed.');
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
