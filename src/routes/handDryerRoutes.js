// server/src/routes/handDryerRoutes.js
// NEW DB-powered routes — replaces the old in-memory handDryers.js plugin

const {
  getAllHandDryers,
  getHandDryersBySeries,
  getHandDryerById,
  createHandDryer,
  updateHandDryer,
  deleteHandDryer
} = require('../controllers/handDryerController');

module.exports = async function (fastify, options) {

  // GET /api/products/hand-dryers
  // Query params: ?series=InstaJet Pro&search=marsh&limit=20&page=1
  fastify.get('/', getAllHandDryers);

  // GET /api/products/hand-dryers/series/InstaJet Pro
  fastify.get('/series/:series', getHandDryersBySeries);

  // GET /api/products/hand-dryers/5
  fastify.get('/:id', getHandDryerById);

  // POST /api/products/hand-dryers
  fastify.post('/', createHandDryer);

  // PUT /api/products/hand-dryers/5
  fastify.put('/:id', updateHandDryer);

  // DELETE /api/products/hand-dryers/5
  fastify.delete('/:id', deleteHandDryer);
};