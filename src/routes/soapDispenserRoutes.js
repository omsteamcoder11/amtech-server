const { getSoapDispensers, getSoapDispenserById, createSoapDispenser, updateSoapDispenser, deleteSoapDispenser } = require('../controllers/soapDispenserController');

module.exports = async function (fastify, options) {
  fastify.get('/', getSoapDispensers);
  fastify.get('/:id', getSoapDispenserById);
  fastify.post('/', createSoapDispenser);
  fastify.put('/:id', updateSoapDispenser);
  fastify.delete('/:id', deleteSoapDispenser);
};