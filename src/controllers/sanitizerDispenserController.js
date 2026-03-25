const SanitizerDispenserProduct = require('../models/SanitizerDispenserProduct');

const getSanitizerDispensers = async (request, reply) => {
  try {
    const { series } = request.query;
    const where = { isActive: true };
    if (series) where.series = series;
    const products = await SanitizerDispenserProduct.findAll({ where, order: [['sortOrder', 'ASC'], ['id', 'ASC']] });
    return reply.send(products);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const getSanitizerDispenserById = async (request, reply) => {
  try {
    const product = await SanitizerDispenserProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const createSanitizerDispenser = async (request, reply) => {
  try {
    const product = await SanitizerDispenserProduct.create(request.body);
    return reply.code(201).send(product);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const updateSanitizerDispenser = async (request, reply) => {
  try {
    const product = await SanitizerDispenserProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const deleteSanitizerDispenser = async (request, reply) => {
  try {
    const product = await SanitizerDispenserProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.destroy();
    return reply.send({ message: 'Deleted' });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = { getSanitizerDispensers, getSanitizerDispenserById, createSanitizerDispenser, updateSanitizerDispenser, deleteSanitizerDispenser };