const SoapDispenserProduct = require('../models/SoapDispenserProduct');

const getSoapDispensers = async (request, reply) => {
  try {
    const { series } = request.query;
    const where = { isActive: true };
    if (series) where.series = series;
    const products = await SoapDispenserProduct.findAll({ where, order: [['sortOrder', 'ASC'], ['id', 'ASC']] });
    return reply.send(products);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const getSoapDispenserById = async (request, reply) => {
  try {
    const product = await SoapDispenserProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const createSoapDispenser = async (request, reply) => {
  try {
    const product = await SoapDispenserProduct.create(request.body);
    return reply.code(201).send(product);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const updateSoapDispenser = async (request, reply) => {
  try {
    const product = await SoapDispenserProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const deleteSoapDispenser = async (request, reply) => {
  try {
    const product = await SoapDispenserProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.destroy();
    return reply.send({ message: 'Deleted' });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = { getSoapDispensers, getSoapDispenserById, createSoapDispenser, updateSoapDispenser, deleteSoapDispenser };