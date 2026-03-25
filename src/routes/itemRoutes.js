const {
  getAllItems, getItemById, createItem, updateItem, deleteItem, updateStatus,
} = require("../controllers/itemController");
const { protect, authorize } = require("../middleware/auth");

async function itemRoutes(fastify, options) {
  fastify.get("/", getAllItems);
  fastify.get("/:id", getItemById);
  fastify.post("/", { preHandler: [protect] }, createItem);
  fastify.put("/:id", { preHandler: [protect] }, updateItem);
  fastify.delete("/:id", { preHandler: [protect] }, deleteItem);
  fastify.patch("/:id/status", { preHandler: [protect, authorize("admin", "moderator")] }, updateStatus);
}

module.exports = itemRoutes;