import { Router } from 'express';
import { env, getIntegrationReadiness } from '../config/env.js';
import { testMongoConnection } from '../config/db.js';

const router = Router();

router.get('/', async (req, res) => {
  const checkDb = req.query.checkDb === 'true';
  const database = checkDb ? await testMongoConnection() : undefined;

  res.status(200).json({
    success: true,
    service: 'FindIt AI Backend API',
    status: 'healthy',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    integrations: getIntegrationReadiness(),
    ...(database ? { database } : {}),
  });
});

export default router;
