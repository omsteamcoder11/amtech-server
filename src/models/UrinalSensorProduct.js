// server/src/models/UrinalSensorProduct.js

const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const UrinalSensorProduct = sequelize.define('UrinalSensorProduct', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  categoryId: { type: DataTypes.INTEGER, allowNull: true },
  series: { type: DataTypes.STRING, allowNull: false },
  model: { type: DataTypes.STRING, allowNull: false },
  desc: { type: DataTypes.TEXT, allowNull: false },
  image: { type: DataTypes.STRING, defaultValue: '' },
  rating: { type: DataTypes.FLOAT, defaultValue: 0 },
  reviews: { type: DataTypes.INTEGER, defaultValue: 0 },
  badge: { type: DataTypes.STRING, defaultValue: '' },
  badgeColor: { type: DataTypes.STRING, defaultValue: 'bg-amber-500' },
  specs: { type: DataTypes.JSONB, defaultValue: [] },
  fullSpecs: { type: DataTypes.JSONB, defaultValue: {} },
  features: { type: DataTypes.JSONB, defaultValue: [] },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
  tableName: 'urinal_sensor_products',
  timestamps: true
});

module.exports = UrinalSensorProduct;