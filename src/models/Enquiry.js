const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Enquiry = sequelize.define(
  "Enquiry",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name:        { type: DataTypes.STRING, allowNull: false },
    email:       { type: DataTypes.STRING, allowNull: false },
    phone:       { type: DataTypes.STRING, allowNull: false },
    company:     { type: DataTypes.STRING, defaultValue: "" },
    message:     { type: DataTypes.TEXT, defaultValue: "" },
    productId:   { type: DataTypes.UUID, allowNull: true },
    productName: { type: DataTypes.STRING, defaultValue: "" },
    productModel:{ type: DataTypes.STRING, defaultValue: "" },
    status:      { type: DataTypes.ENUM("unread", "read", "replied"), defaultValue: "unread" },
  },
  { tableName: "enquiries", timestamps: true }
);

module.exports = Enquiry;