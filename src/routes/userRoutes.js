const {
  getAllUsers, getUserById, updateUser, deleteUser, updateRole,
} = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");

async function userRoutes(fastify, options) {
  fastify.get("/", { preHandler: [protect, authorize("admin")] }, getAllUsers);
  fastify.get("/:id", { preHandler: [protect] }, getUserById);
  fastify.put("/:id", { preHandler: [protect] }, updateUser);
  fastify.delete("/:id", { preHandler: [protect, authorize("admin")] }, deleteUser);
  fastify.put("/:id/role", { preHandler: [protect, authorize("admin")] }, updateRole);
}

module.exports = userRoutes;