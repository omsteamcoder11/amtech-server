require("dotenv").config();
const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");
const sequelize = require("./db");

// Load ALL models
require("./models");

// Seed functions
const { seedCategories } = require("./models/categoryModel");

// Generic Product model
const GenericProduct = require('./models/GenericProduct');

// --- ROUTE IMPORTS ---
const mainRoutes               = require("./routes");
const categoryRoutes           = require("./routes/categoryRoutes");
const handDryerRoutes          = require("./routes/handDryerRoutes");
const uploadRoutes             = require("./routes/uploadRoutes");
const urinalSensorRoutes       = require("./routes/urinalSensorRoutes");
const sensorTapRoutes          = require("./routes/sensorTapRoutes");
const washroomPanelRoutes      = require("./routes/washroomPanelRoutes");
const soapDispenserRoutes      = require("./routes/soapDispenserRoutes");
const sanitizerDispenserRoutes = require("./routes/sanitizerDispenserRoutes");

// --- CORS from .env ---
// CORS_ORIGINS in .env should be comma-separated, e.g.:
// CORS_ORIGINS=http://localhost:5173,http://localhost:3000
const corsOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(",").map((o) => o.trim())
  : [];

// --- PLUGINS ---
fastify.register(cors, {
  origin: corsOrigins,
  credentials: true,
});

// --- REGISTER SPECIFIC ROUTES ---
fastify.register(mainRoutes,               { prefix: "/api" });
fastify.register(categoryRoutes,           { prefix: "/api" });
fastify.register(uploadRoutes,             { prefix: "/api/upload" });
fastify.register(handDryerRoutes,          { prefix: "/api/products/hand-dryers" });
fastify.register(urinalSensorRoutes,       { prefix: "/api/products/urinal-sensors" });
fastify.register(sensorTapRoutes,          { prefix: "/api/products/sensor-taps" });
fastify.register(washroomPanelRoutes,      { prefix: "/api/products/washroom-panels" });
fastify.register(soapDispenserRoutes,      { prefix: "/api/products/soap-dispensers" });
fastify.register(sanitizerDispenserRoutes, { prefix: "/api/products/sanitizer-dispensers" });

// --- GENERIC ROUTES FOR NEW CATEGORIES ---
fastify.get('/api/cat-products/:slug', async (req, reply) => {
  try {
    const { series } = req.query;
    const where = { categorySlug: req.params.slug, isActive: true };
    if (series) where.series = series;
    const products = await GenericProduct.findAll({
      where,
      order: [['sortOrder', 'ASC'], ['id', 'ASC']]
    });
    return reply.send(products);
  } catch (err) {
    req.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
});

fastify.post('/api/cat-products/:slug', async (req, reply) => {
  try {
    const product = await GenericProduct.create({
      ...req.body,
      categorySlug: req.params.slug
    });
    return reply.code(201).send(product);
  } catch (err) {
    req.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
});

fastify.put('/api/cat-products/:slug/:id', async (req, reply) => {
  try {
    const product = await GenericProduct.findByPk(req.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.update(req.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
});

fastify.delete('/api/cat-products/:slug/:id', async (req, reply) => {
  try {
    const product = await GenericProduct.findByPk(req.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.destroy();
    return reply.send({ message: 'Deleted' });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
});

// --- WORKER SETUP ---
if (process.env.REDIS_URL || process.env.ENABLE_WORKER === 'true') {
  require("./queues/worker");
  console.log('⚙️ Worker started.');
} else {
  console.log('⚠️ Worker skipped (no Redis). Set ENABLE_WORKER=true to enable.');
}

// --- ERROR HANDLERS ---
fastify.setNotFoundHandler((req, reply) => {
  reply.status(404).send({ message: "Route not found" });
});

fastify.setErrorHandler((error, req, reply) => {
  fastify.log.error(error);
  reply.status(error.statusCode || 500).send({
    message: error.message || "Internal Server Error",
  });
});

// --- SERVER START ---
const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL connected");

    await sequelize.sync({ alter: false });
    console.log("✅ Models synced");

    await seedCategories();

    await fastify.listen({ port: PORT, host: "0.0.0.0" });
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`🌐 CORS allowed origins: ${corsOrigins.join(", ")}`);
  } catch (err) {
    console.error("❌ Server failed:", err.message);
    process.exit(1);
  }
};

start();