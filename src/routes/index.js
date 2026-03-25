const authRoutes    = require("./authRoutes");
const userRoutes    = require("./userRoutes");
const itemRoutes    = require("./itemRoutes");
const productRoutes = require("./productRoutes");
const enquiryRoutes = require("./enquiryRoutes");

async function routes(fastify, options) {
  fastify.register(authRoutes,    { prefix: "/auth" });
  fastify.register(userRoutes,    { prefix: "/users" });
  fastify.register(itemRoutes,    { prefix: "/items" });
  fastify.register(productRoutes, { prefix: "/products" });
  fastify.register(enquiryRoutes, { prefix: "/enquiries" });

  fastify.get("/health", async (request, reply) => {
    return { status: "ok", timestamp: new Date().toISOString() };
  });
}

module.exports = routes;
