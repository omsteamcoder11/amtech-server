const { Queue } = require('bullmq');
const ioredis = require('ioredis');
require('dotenv').config();

const connection = new ioredis(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
  maxRetriesPerRequest: null,
  lazyConnect: true,
  retryStrategy(times) {
    if (times > 3) {
      console.warn('⚠️ Redis unavailable, queue features disabled.');
      return null;
    }
    return Math.min(times * 500, 2000);
  },
});

connection.on('error', () => {});

const productQueue = new Queue('product-updates', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: { count: 100 },
    removeOnFail:     { count: 500 },
  },
});

console.log('✅ Product queue initialized.');

module.exports = { connection, productQueue };