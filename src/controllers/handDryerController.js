// server/src/controllers/handDryerController.js

const { Op } = require('sequelize');
const HandDryerProduct = require('../models/HandDryerProducts');
const { Category } = require('../models/categoryModel');

// GET all hand dryer products (with optional series filter)
const getAllHandDryers = async (request, reply) => {
  try {
    const { series, search, limit = 100, page = 1 } = request.query;
    const where = { isActive: true };

    if (series) where.series = series;
    if (search) {
      where[Op.or] = [
        { desc:  { [Op.iLike]: `%${search}%` } },
        { model: { [Op.iLike]: `%${search}%` } },
        { series:{ [Op.iLike]: `%${search}%` } }
      ];
    }

    const products = await HandDryerProduct.findAll({
      where,
      order: [['sortOrder', 'ASC'], ['id', 'ASC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit)
    });

    return reply.send(products);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

// GET products by series slug
const getHandDryersBySeries = async (request, reply) => {
  try {
    const { series } = request.params;
    const products = await HandDryerProduct.findAll({
      where: { series: { [Op.iLike]: series }, isActive: true },
      order: [['sortOrder', 'ASC']]
    });
    return reply.send(products);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

// GET single product by id
const getHandDryerById = async (request, reply) => {
  try {
    const { id } = request.params;
    const product = await HandDryerProduct.findByPk(id);
    if (!product) return reply.code(404).send({ error: 'Product not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

// CREATE new product
const createHandDryer = async (request, reply) => {
  try {
    const product = await HandDryerProduct.create(request.body);
    return reply.code(201).send(product);
  } catch (err) {
    console.error('CREATE ERROR:', err.message); // ← ADD THIS
    return reply.code(500).send({ error: err.message });
  }
};

// UPDATE product
const updateHandDryer = async (request, reply) => {
  try {
    const { id } = request.params;
    const product = await HandDryerProduct.findByPk(id);
    if (!product) return reply.code(404).send({ error: 'Product not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

// DELETE product
const deleteHandDryer = async (request, reply) => {
  try {
    const { id } = request.params;
    const product = await HandDryerProduct.findByPk(id);
    if (!product) return reply.code(404).send({ error: 'Product not found' });
    await product.destroy();
    return reply.send({ success: true, message: `Product ${id} deleted` });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = {
  getAllHandDryers,
  getHandDryersBySeries,
  getHandDryerById,
  createHandDryer,
  updateHandDryer,
  deleteHandDryer
};