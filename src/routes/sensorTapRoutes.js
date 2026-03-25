const { getSensorTaps, getSensorTapById, createSensorTap, updateSensorTap, deleteSensorTap } = require('../controllers/sensorTapController');

module.exports = async function (fastify, options) {
  fastify.get('/', getSensorTaps);
  fastify.get('/:id', getSensorTapById);
  fastify.post('/', createSensorTap);
  fastify.put('/:id', updateSensorTap);
  fastify.delete('/:id', deleteSensorTap);
};