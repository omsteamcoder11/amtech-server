const { getGenericProducts, getGenericProductById, createGenericProduct, updateGenericProduct, deleteGenericProduct } = require('../controllers/genericProductController');

module.exports = async function (fastify, options) {
  fastify.get('/', async (request, reply) => {
    return getGenericProducts(request, reply);
  });
  fastify.get('/:id', async (request, reply) => {
    return getGenericProductById(request, reply);
  });
  fastify.post('/', async (request, reply) => {
    return createGenericProduct(request, reply);
  });
  fastify.put('/:id', async (request, reply) => {
    return updateGenericProduct(request, reply);
  });
  fastify.delete('/:id', async (request, reply) => {
    return deleteGenericProduct(request, reply);
  });
};