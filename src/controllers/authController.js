const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const safeUser = (user) => ({
  id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar,
});

// @route  POST /api/auth/register
exports.register = async (req, reply) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return reply.code(400).send({ message: "All fields are required" });

    const exists = await User.findOne({ where: { email } });
    if (exists) return reply.code(409).send({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hashed });

    reply.code(201).send({
      message: "Registered successfully",
      token: generateToken(user.id, user.role),
      user: safeUser(user),
    });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  POST /api/auth/login
exports.login = async (req, reply) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return reply.code(401).send({ message: "Invalid credentials" });

    reply.send({
      message: "Login successful",
      token: generateToken(user.id, user.role),
      user: safeUser(user),
    });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  GET /api/auth/me
exports.getMe = async (req, reply) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
    });
    reply.send({ user });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  POST /api/auth/logout
exports.logout = (req, reply) => {
  reply.send({ message: "Logged out successfully" });
};

// @route  PUT /api/auth/change-password
exports.changePassword = async (req, reply) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.user.id);
    if (!(await bcrypt.compare(currentPassword, user.password)))
      return reply.code(401).send({ message: "Current password is incorrect" });

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    reply.send({ message: "Password changed successfully" });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};