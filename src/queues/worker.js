const { Worker } = require('bullmq');
const ioredis = require('bullmq/node_modules/ioredis');
require('dotenv').config();

const connection = new ioredis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: null,
  lazyConnect: true,
  retryStrategy(times) {
    if (times > 3) return null;
    return Math.min(times * 500, 2000);
  },
});

connection.on('error', () => {});

const worker = new Worker('product-updates', async (job) => {
  console.log(`⚙️ Processing job ${job.id}: ${job.data.name}`);

  switch (job.name) {
    case 'sync-inventory':
      console.log(`📦 Syncing inventory for product: ${job.data.productId}`);
      break;
    case 'update-price':
      console.log(`💰 Updating price for product: ${job.data.productId}`);
      break;
    default:
      console.log(`🔧 Running generic product update for: ${job.data.name}`);
  }
}, {
  connection,
  concurrency: 5,
});

worker.on('completed', (job) => {
  console.log(`✅ Job ${job.id} completed!`);
});

worker.on('failed', (job, err) => {
  console.error(`❌ Job ${job?.id} failed:`, err.message);
});

async function shutdown() {
  console.log('🛑 Shutting down worker...');
  await worker.close();
  process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

module.exports = worker;