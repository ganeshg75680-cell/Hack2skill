import dns from 'node:dns';
import mongoose from 'mongoose';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

let gridfsBucket = null;

function ensureSrvDnsFallback() {
  if (!env.mongodbUri.startsWith('mongodb+srv://')) return;
  const currentServers = dns.getServers();
  const onlyLoopback =
    currentServers.length === 0 ||
    currentServers.every((s) => s === '127.0.0.1' || s === '::1');
  if (onlyLoopback) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
    logger.info('Configured public DNS fallback for mongodb+srv SRV lookup.');
  }
}

const READY_STATE_LABELS = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export async function connectDB() {
  if (!env.mongodbUri) {
    logger.warn('MONGODB_URI is not set. Database features are disabled until configured.');
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  try {
    ensureSrvDnsFallback();
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    });

    gridfsBucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
      bucketName: 'item_images',
    });

    logger.info('Connected to MongoDB', {
      database: mongoose.connection.name,
      bucket: 'item_images',
    });
    return true;
  } catch (err) {
    logger.error('MongoDB connection failed', { message: err.message });
    return false;
  }
}

export function getGridFSBucket() {
  if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
    return null;
  }
  if (!gridfsBucket) {
    gridfsBucket = new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
      bucketName: 'item_images',
    });
  }
  return gridfsBucket;
}

export async function testMongoConnection() {
  if (!env.mongodbUri) {
    return {
      configured: false,
      connected: false,
      state: 'unconfigured',
      databaseName: null,
      storageBucketReady: false,
      message: 'MONGODB_URI is not configured in backend/.env.',
    };
  }

  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }

  const readyState = mongoose.connection.readyState;
  if (readyState !== 1 || !mongoose.connection.db) {
    return {
      configured: true,
      connected: false,
      state: READY_STATE_LABELS[readyState] || 'disconnected',
      databaseName: null,
      storageBucketReady: false,
      message: 'Unable to reach MongoDB server. Verify MONGODB_URI and ensure MongoDB is running.',
    };
  }

  try {
    await mongoose.connection.db.admin().ping();
    const bucket = getGridFSBucket();

    return {
      configured: true,
      connected: true,
      state: 'connected',
      databaseName: mongoose.connection.name,
      storageBucketReady: Boolean(bucket),
      message: 'MongoDB database and private GridFS storage bucket (item_images) are connected and ready.',
    };
  } catch (err) {
    return {
      configured: true,
      connected: false,
      state: 'error',
      databaseName: mongoose.connection.name || null,
      storageBucketReady: false,
      message: err.message || 'MongoDB health check failed.',
    };
  }
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    gridfsBucket = null;
  }
}
