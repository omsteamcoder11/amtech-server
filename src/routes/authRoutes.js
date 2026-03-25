const {
  register, login, getMe, logout, changePassword,
} = require("../controllers/authController");
const { protect } = require("../middleware/auth");

async function authRoutes(fastify, options) {
  fastify.post("/register", register);
  fastify.post("/login", login);
  fastify.get("/me", { preHandler: [protect] }, getMe);
  fastify.post("/logout", { preHandler: [protect] }, logout);
  fastify.put("/change-password", { preHandler: [protect] }, changePassword);
}

module.exports = authRoutes;