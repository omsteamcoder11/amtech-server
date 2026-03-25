// server/src/models/index.js

const User             = require("./User");
const Product          = require("./Product");
const Item             = require("./Item");
const Enquiry          = require("./Enquiry");
const { Category }     = require("./categoryModel");
const HandDryerProduct = require("./HandDryerProducts");
const UrinalSensorProduct = require("./UrinalSensorProduct");
const SensorTapProduct = require("./SensorTapProduct");
const WashroomPanelProduct = require("./WashroomPanelProduct");
const SoapDispenserProduct = require("./SoapDispenserProduct");
const SanitizerDispenserProduct = require("./SanitizerDispenserProduct");
const GenericProduct = require("./GenericProduct");
// --- Associations ---
User.hasMany(Product, { foreignKey: "createdBy", as: "products" });
Product.belongsTo(User, { foreignKey: "createdBy", as: "creator" });

User.hasMany(Item, { foreignKey: "createdBy", as: "items" });
Item.belongsTo(User, { foreignKey: "createdBy", as: "creator" });

// HandDryerProduct → Category (subcategory)

module.exports = { User, Product, Item, Enquiry, Category, HandDryerProduct };