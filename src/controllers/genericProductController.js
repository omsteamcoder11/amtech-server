const GenericProduct = require('../models/GenericProduct');

// Extract slug from request URL e.g. /api/products/water-tank → water-tank
const getSlugFromUrl = (request) => {
  const url = request.url; // e.g. /api/products/water-tank or /api/products/water-tank?series=...
  const match = url.match(/\/api\/products\/([^/?]+)/);
  return match ? match[1] : null;
};

const getGenericProducts = async (request, reply) => {
  try {
    const slug = getSlugFromUrl(request);
    const { series } = request.query;
    const where = { categorySlug: slug, isActive: true };
    if (series) where.series = series;
    const products = await GenericProduct.findAll({ where, order: [['sortOrder', 'ASC'], ['id', 'ASC']] });
    return reply.send(products);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const getGenericProductById = async (request, reply) => {
  try {
    const product = await GenericProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const createGenericProduct = async (request, reply) => {
  try {
    const slug = getSlugFromUrl(request);
    const product = await GenericProduct.create({ ...request.body, categorySlug: slug });
    return reply.code(201).send(product);
  } catch (err) {
    request.log.error(err);
    return reply.code(500).send({ error: err.message });
  }
};

const updateGenericProduct = async (request, reply) => {
  try {
    const product = await GenericProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.update(request.body);
    return reply.send(product);
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

const deleteGenericProduct = async (request, reply) => {
  try {
    const product = await GenericProduct.findByPk(request.params.id);
    if (!product) return reply.code(404).send({ error: 'Not found' });
    await product.destroy();
    return reply.send({ message: 'Deleted' });
  } catch (err) {
    return reply.code(500).send({ error: err.message });
  }
};

module.exports = { getGenericProducts, getGenericProductById, createGenericProduct, updateGenericProduct, deleteGenericProduct };