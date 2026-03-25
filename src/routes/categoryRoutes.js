const {
  getCategories,
  getCategoriesFlat,
  createCategory,
  updateCategory,
  deleteCategory,
  reorderCategories
} = require('../controllers/categoryController');

module.exports = async function (fastify, options) {

  // GET /api/categories
  fastify.get('/categories', getCategories);

  // GET /api/categories/flat
  fastify.get('/categories/flat', getCategoriesFlat);

  // POST /api/categories
  fastify.post('/categories', createCategory);

  // POST /api/categories/reorder — must be before /:id routes
  fastify.post('/categories/reorder', reorderCategories);

  // PUT /api/categories/:id
  fastify.put('/categories/:id', updateCategory);

  // DELETE /api/categories/:id
  fastify.delete('/categories/:id', deleteCategory);

};