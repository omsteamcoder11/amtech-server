const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const SanitizerDispenserProduct = sequelize.define('SanitizerDispenserProduct', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  categoryId: { type: DataTypes.INTEGER, allowNull: true },
  series: { type: DataTypes.STRING, allowNull: false },
  model: { type: DataTypes.STRING, allowNull: false },
  desc: { type: DataTypes.STRING, allowNull: false },
  image: { type: DataTypes.STRING, defaultValue: '' },
  rating: { type: DataTypes.FLOAT, defaultValue: 4.5 },
  reviews: { type: DataTypes.INTEGER, defaultValue: 0 },
  badge: { type: DataTypes.STRING, defaultValue: '' },
  badgeColor: { type: DataTypes.STRING, defaultValue: 'bg-amber-500' },
  specs: { type: DataTypes.JSONB, defaultValue: [] },
  fullSpecs: { type: DataTypes.JSONB, defaultValue: {} },
  features: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'sanitizer_dispenser_products', timestamps: true });

module.exports = SanitizerDispenserProduct;