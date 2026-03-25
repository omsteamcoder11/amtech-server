const { getWashroomPanels, getWashroomPanelById, createWashroomPanel, updateWashroomPanel, deleteWashroomPanel } = require('../controllers/washroomPanelController');

module.exports = async function (fastify, options) {
  fastify.get('/', getWashroomPanels);
  fastify.get('/:id', getWashroomPanelById);
  fastify.post('/', createWashroomPanel);
  fastify.put('/:id', updateWashroomPanel);
  fastify.delete('/:id', deleteWashroomPanel);
};