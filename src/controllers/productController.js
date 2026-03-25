const { Op } = require("sequelize");
const { Product, User } = require("../models");

// @route  GET /api/products
exports.getAllProducts = async (req, reply) => {
  try {
    const { page = 1, limit = 20, search, category, brand, status, minPrice, maxPrice, sort = "createdAt", order = "DESC" } = req.query;
    const where = {};

    if (search)
      where[Op.or] = [
        { name:        { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    if (category) where.category = category;
    if (brand)    where.brand    = brand;
    if (status)   where.status   = status;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }

    const { count, rows: products } = await Product.findAndCountAll({
      where,
      include: [{ model: User, as: "creator", attributes: ["id", "name", "email"] }],
      order: [[sort, order.toUpperCase()]],
      limit: Number(limit),
      offset: (page - 1) * limit,
    });

    reply.send({ products, total: count, page: Number(page), pages: Math.ceil(count / limit) });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  GET /api/products/categories
exports.getCategories = async (req, reply) => {
  try {
    const rows = await Product.findAll({
      where: { status: "active" },
      attributes: ["category"],
      group: ["category"],
    });
    reply.send({ categories: rows.map((r) => r.category) });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  GET /api/products/:id
exports.getProductById = async (req, reply) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: User, as: "creator", attributes: ["id", "name", "email"] }],
    });
    if (!product) return reply.code(404).send({ message: "Product not found" });
    reply.send({ product });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  POST /api/products  [admin]
exports.createProduct = async (req, reply) => {
  try {
    const { name, description, price, comparePrice, category, brand, images, stock, sku, tags, status } = req.body;
    if (!name || !price || !category)
      return reply.code(400).send({ message: "Name, price, and category are required" });

    const product = await Product.create({
      name, description, price, comparePrice, category,
      brand, images, stock, sku, tags, status,
      createdBy: req.user.id,
    });

    reply.code(201).send({ message: "Product created", product });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  PUT /api/products/:id  [admin]
exports.updateProduct = async (req, reply) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return reply.code(404).send({ message: "Product not found" });

    const { name, description, price, comparePrice, category, brand, images, stock, sku, tags, status } = req.body;
    await product.update({ name, description, price, comparePrice, category, brand, images, stock, sku, tags, status });

    reply.send({ message: "Product updated", product });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  DELETE /api/products/:id  [admin]
exports.deleteProduct = async (req, reply) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return reply.code(404).send({ message: "Product not found" });
    await product.destroy();
    reply.send({ message: "Product deleted" });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  PATCH /api/products/:id/stock  [admin]
exports.updateStock = async (req, reply) => {
  try {
    const { stock } = req.body;
    if (stock === undefined || stock < 0)
      return reply.code(400).send({ message: "Valid stock value required" });

    const product = await Product.findByPk(req.params.id);
    if (!product) return reply.code(404).send({ message: "Product not found" });

    await product.update({ stock });
    reply.send({ message: "Stock updated", product });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};

// @route  PATCH /api/products/:id/status  [admin]
exports.updateStatus = async (req, reply) => {
  try {
    const { status } = req.body;
    if (!["active", "inactive", "draft"].includes(status))
      return reply.code(400).send({ message: "Invalid status" });

    const product = await Product.findByPk(req.params.id);
    if (!product) return reply.code(404).send({ message: "Product not found" });

    await product.update({ status });
    reply.send({ message: "Status updated", product });
  } catch (err) {
    reply.code(500).send({ message: "Server error", error: err.message });
  }
};