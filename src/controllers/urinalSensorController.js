// server/src/controllers/urinalSensorController.js

const { Op } = require('sequelize');
const UrinalSensorProduct = require('../models/UrinalSensorProduct');

const getAllUrinalSensors = async (request, reply) => {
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
    const products = await UrinalSensorProduct.findAll({
      where,
      order: [['sortOrder', 'ASC'], ['id', 'ASC']],
      limit: Number(limit),
      offset: (Number(page) - 1) * Number(limit)
    });
    return reply.send(products);
  } catch (err) {
    console.error('GET ERROR:', err.message);
    return reply.code(500).send({ error: err.message });
  }
};

const getUrinalSensorById = async (request, reply) => {
  try {
    const { id } = request.params;
    const product = await UrinalSensorProduct.findByPk(id);
    if (!product) return reply.code(404).send({ error: 'Product not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const createUrinalSensor = async (request, reply) => {
  try {
    console.error('CREATE BODY:', JSON.stringify(request.body));
    const product = await UrinalSensorProduct.create(request.body);
    return reply.code(201).send(product);
  } catch (err) {
    console.error('CREATE ERROR:', err.message);
    return reply.code(500).send({ error: err.message });
  }
};

const updateUrinalSensor = async (request, reply) => {
  try {
    const { id } = request.params;
    const product = await UrinalSensorProduct.findByPk(id);
    if (!product) return reply.code(404).send({ error: 'Product not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const deleteUrinalSensor = async (request, reply) => {
  try {
    const { id } = request.params;
    const product = await UrinalSensorProduct.findByPk(id);
    if (!product) return reply.code(404).send({ error: 'Product not found' });
    await product.destroy();
    return reply.send({ success: true, message: `Product ${id} deleted` });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = {
  getAllUrinalSensors,
  getUrinalSensorById,
  createUrinalSensor,
  updateUrinalSensor,
  deleteUrinalSensor
};