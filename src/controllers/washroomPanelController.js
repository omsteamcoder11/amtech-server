const WashroomPanelProduct = require('../models/WashroomPanelProduct');

const getWashroomPanels = async (request, reply) => {
  try {
    const { series } = request.query;
    const where = { isActive: true };
    if (series) where.series = series;
    const products = await WashroomPanelProduct.findAll({ where, order: [['sortOrder', 'ASC'], ['id', 'ASC']] });
    return reply.send(products);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const getWashroomPanelById = async (request, reply) => {
  try {
    const product = await WashroomPanelProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const createWashroomPanel = async (request, reply) => {
  try {
    const product = await WashroomPanelProduct.create(request.body);
    return reply.code(201).send(product);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const updateWashroomPanel = async (request, reply) => {
  try {
    const product = await WashroomPanelProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const deleteWashroomPanel = async (request, reply) => {
  try {
    const product = await WashroomPanelProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.destroy();
    return reply.send({ message: 'Deleted' });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = { getWashroomPanels, getWashroomPanelById, createWashroomPanel, updateWashroomPanel, deleteWashroomPanel };