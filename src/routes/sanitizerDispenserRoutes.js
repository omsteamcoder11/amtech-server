const { getSanitizerDispensers, getSanitizerDispenserById, createSanitizerDispenser, updateSanitizerDispenser, deleteSanitizerDispenser } = require('../controllers/sanitizerDispenserController');

module.exports = async function (fastify, options) {
  fastify.get('/', getSanitizerDispensers);
  fastify.get('/:id', getSanitizerDispenserById);
  fastify.post('/', createSanitizerDispenser);
  fastify.put('/:id', updateSanitizerDispenser);
  fastify.delete('/:id', deleteSanitizerDispenser);
};