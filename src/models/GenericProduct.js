const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const GenericProduct = sequelize.define('GenericProduct', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  categoryId: { type: DataTypes.INTEGER, allowNull: true },
  categorySlug: { type: DataTypes.STRING, allowNull: false }, // stores the category slug e.g. 'water-tank'
  series: { type: DataTypes.STRING, allowNull: false, defaultValue: '' },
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
}, { tableName: 'generic_products', timestamps: true });

module.exports = GenericProduct;