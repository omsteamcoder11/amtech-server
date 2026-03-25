const jwt = require("jsonwebtoken");
const { User } = require("../models");

exports.protect = async (request, reply) => {
  try {
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      return reply.code(401).send({ message: "Not authorized, no token" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    request.user = await User.findByPk(decoded.id, {
      attributes: { exclude: ["password"] }
    });

    if (!request.user)
      return reply.code(401).send({ message: "User no longer exists" });

  } catch (err) {
    return reply.code(401).send({ message: "Token invalid or expired" });
  }
};

exports.authorize = (...roles) => async (request, reply) => {
  if (!roles.includes(request.user.role))
    return reply.code(403).send({
      message: `Role '${request.user.role}' is not allowed`,
    });
};