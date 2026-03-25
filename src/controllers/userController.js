const { Op } = require("sequelize");
const { User } = require("../models");

// @route  GET /api/users  [admin]
exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;
    const where = {};

    if (search)
      where[Op.or] = [
        { name:  { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
      ];
    if (role) where.role = role;

    const { count, rows: users } = await User.findAndCountAll({
      where,
      attributes: { exclude: ["password"] },
      order: [["createdAt", "DESC"]],
      limit: Number(limit),
      offset: (page - 1) * limit,
    });

    res.json({ users, total: count, page: Number(page), pages: Math.ceil(count / limit) });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route  GET /api/users/:id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ["password"] },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route  PUT /api/users/:id
exports.updateUser = async (req, res) => {
  try {
    if (req.user.id !== req.params.id && req.user.role !== "admin")
      return res.status(403).json({ message: "Forbidden" });

    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, email, avatar } = req.body;
    await user.update({ name, email, avatar });

    const { password: _, ...safeUser } = user.toJSON();
    res.json({ message: "User updated", user: safeUser });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route  DELETE /api/users/:id  [admin]
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await user.destroy();
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route  PUT /api/users/:id/role  [admin]
exports.updateRole = async (req, res) => {
  try {
    const { role } = req.body;
    const validRoles = ["user", "admin", "moderator"];
    if (!validRoles.includes(role))
      return res.status(400).json({ message: "Invalid role" });

    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.update({ role });
    const { password: _, ...safeUser } = user.toJSON();
    res.json({ message: "Role updated", user: safeUser });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};