// server/src/routes/urinalSensorRoutes.js

const {
  getAllUrinalSensors,
  getUrinalSensorById,
  createUrinalSensor,
  updateUrinalSensor,
  deleteUrinalSensor
} = require('../controllers/urinalSensorController');

module.exports = async function (fastify, options) {
  fastify.get('/',     getAllUrinalSensors);
  fastify.get('/:id', getUrinalSensorById);
  fastify.post('/',   createUrinalSensor);
  fastify.put('/:id', updateUrinalSensor);
  fastify.delete('/:id', deleteUrinalSensor);
};