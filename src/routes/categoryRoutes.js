const {
  getCategories,
  getCategoriesFlat,
  createCategory,
  updateCategory,
  deleteCategory,
  reorderCategories,
  // ── NEW ──
  getParentCategories,
  getSubcategories,
  getSubcategoriesByParent
} = require('../controllers/categoryController');

module.exports = async function (fastify, options) {

  // ── EXISTING ROUTES (unchanged) ──────────────────────────────────────────
  fastify.get('/categories',         getCategories);
  fastify.get('/categories/flat',    getCategoriesFlat);
  fastify.post('/categories',        createCategory);
fastify.put('/categories/reorder', reorderCategories);  fastify.put('/categories/:id',     updateCategory);
  fastify.delete('/categories/:id',  deleteCategory);

  // ── NEW ROUTES ────────────────────────────────────────────────────────────
  // GET /api/categories/parents → only main categories (for Categories section)
  fastify.get('/categories/parents', getParentCategories);

  // GET /api/categories/subcategories → all subcategories flat list
  fastify.get('/categories/subcategories', getSubcategories);

  // GET /api/categories/:parentId/subcategories → subcategories for dropdown in Products
  fastify.get('/categories/:parentId/subcategories', getSubcategoriesByParent);

};