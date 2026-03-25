const {
  getAllProducts, getProductById, createProduct, updateProduct,
  deleteProduct, updateStock, updateStatus, getCategories,
} = require("../controllers/productController");
const { protect, authorize } = require("../middleware/auth");

async function productRoutes(fastify, options) {
  fastify.get("/", getAllProducts);
  fastify.get("/categories", getCategories);
  fastify.get("/:id", getProductById);
  fastify.post("/", { preHandler: [protect, authorize("admin")] }, createProduct);
  fastify.put("/:id", { preHandler: [protect, authorize("admin")] }, updateProduct);
  fastify.delete("/:id", { preHandler: [protect, authorize("admin")] }, deleteProduct);
  fastify.patch("/:id/stock", { preHandler: [protect, authorize("admin")] }, updateStock);
  fastify.patch("/:id/status", { preHandler: [protect, authorize("admin")] }, updateStatus);
}

module.exports = productRoutes;