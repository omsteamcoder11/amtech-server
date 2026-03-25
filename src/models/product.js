const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Product = sequelize.define(
  "Product",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name:         { type: DataTypes.STRING, allowNull: false },
    description:  { type: DataTypes.TEXT, defaultValue: "" },
    price:        { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
    comparePrice: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    category:     { type: DataTypes.STRING, allowNull: false },
    brand:        { type: DataTypes.STRING, defaultValue: "" },
    images:       { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
    stock:        { type: DataTypes.INTEGER, defaultValue: 0, validate: { min: 0 } },
    sku:          { type: DataTypes.STRING, unique: true },
    status:       { type: DataTypes.ENUM("active", "inactive", "draft"), defaultValue: "active" },
    tags:         { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
    ratingAvg:    { type: DataTypes.FLOAT, defaultValue: 0 },
    ratingCount:  { type: DataTypes.INTEGER, defaultValue: 0 },
    createdBy:    { type: DataTypes.UUID, allowNull: true },
  },
  { tableName: "products", timestamps: true }
);

module.exports = Product;