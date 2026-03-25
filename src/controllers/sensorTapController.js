const SensorTapProduct = require('../models/SensorTapProduct');
const { Op } = require('sequelize');

const getSensorTaps = async (request, reply) => {
  try {
    const { series } = request.query;
    const where = { isActive: true };
    if (series) where.series = series;
    const products = await SensorTapProduct.findAll({ where, order: [['sortOrder', 'ASC'], ['id', 'ASC']] });
    return reply.send(products);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const getSensorTapById = async (request, reply) => {
  try {
    const product = await SensorTapProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const createSensorTap = async (request, reply) => {
  try {
    const product = await SensorTapProduct.create(request.body);
    return reply.code(201).send(product);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const updateSensorTap = async (request, reply) => {
  try {
    const product = await SensorTapProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const deleteSensorTap = async (request, reply) => {
  try {
    const product = await SensorTapProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.destroy();
    return reply.send({ message: 'Deleted' });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = { getSensorTaps, getSensorTapById, createSensorTap, updateSensorTap, deleteSensorTap };