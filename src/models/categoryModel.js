// server/src/models/categoryModel.js

const sequelize = require('../db');
const { DataTypes } = require('sequelize');

const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, allowNull: false, unique: true },
  title: { type: DataTypes.STRING, allowNull: true, defaultValue: null }, // ← NEW: custom heading for website
  description: { type: DataTypes.TEXT },
  image: { type: DataTypes.STRING },
  parentId: { type: DataTypes.INTEGER, allowNull: true, defaultValue: null },
  isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 }
}, { tableName: 'categories', timestamps: true });

Category.hasMany(Category, { as: 'subcategories', foreignKey: 'parentId' });
Category.belongsTo(Category, { as: 'parent', foreignKey: 'parentId' });

const seedCategories = async () => {
  try {
    const count = await Category.count();
    if (count > 0) { console.log('✅ Categories already seeded, skipping.'); return; }

    const parents = await Category.bulkCreate([
      { name: 'Hand Dryers',          slug: 'hand-dryers',          description: 'ISI Certified high-speed hand dryers for commercial use', sortOrder: 1 },
      { name: 'Urinal Sensors',       slug: 'urinal-sensors',       description: 'Automatic urinal flush sensors and controllers',          sortOrder: 2 },
      { name: 'Sensor Taps',          slug: 'sensor-taps',          description: 'Touchless sensor taps for washrooms',                     sortOrder: 3 },
      { name: 'Washroom Panels',      slug: 'washroom-panels',      description: 'Smart washroom control panels and displays',              sortOrder: 4 },
      { name: 'Soap Dispensers',      slug: 'soap-dispensers',      description: 'Automatic and manual soap dispensers',                    sortOrder: 5 },
      { name: 'Sanitizer Dispensers', slug: 'sanitizer-dispensers', description: 'Hand sanitizer dispensers for hygiene stations',          sortOrder: 6 }
    ], { returning: true });

    const hd = parents.find(p => p.slug === 'hand-dryers');

    await Category.bulkCreate([
      { name: 'InstaJet Pro', slug: 'instajet-pro', title: 'InstaJet Pro Automatic Hand Dryers',                                          description: 'High-speed brushless motors with HEPA filtration',  parentId: hd.id, sortOrder: 1 },
      { name: 'V Jet',        slug: 'v-jet',        title: 'V Jet Automatic Hand Dryers – High-Speed, Energy Efficient & Compact Design', description: 'Compact V-shaped design for modern washrooms',      parentId: hd.id, sortOrder: 2 },
      { name: 'Dual Jet',     slug: 'dual-jet',     title: 'Dual Jet Automatic Hand Dryers – High-Speed & Heavy-Duty Performance',        description: 'Dual motor technology for ultra-fast drying',       parentId: hd.id, sortOrder: 3 },
      { name: 'SlimJet Pro',  slug: 'slimjet-pro',  title: 'SlimJet Pro Automatic Hand Dryers – Compact & Energy Efficient Design',       description: 'Ultra-slim profile for space-saving installation',  parentId: hd.id, sortOrder: 4 },
      { name: 'Compact',      slug: 'compact',      title: 'Compact Hand Dryers – Small Size, Great Performance',                         description: 'Perfect for small washrooms and tight spaces',      parentId: hd.id, sortOrder: 5 },
      { name: 'Commercial',   slug: 'commercial',   title: 'Commercial Hand Dryers – Heavy Duty for High Traffic',                        description: 'Built for malls, airports, and public facilities',  parentId: hd.id, sortOrder: 6 },
      { name: 'Luxury',       slug: 'luxury',       title: 'Luxury Hand Dryers – Premium Finishes',                                       description: 'Gold, rose gold, and chrome for upscale venues',    parentId: hd.id, sortOrder: 7 },
      { name: 'Industrial',   slug: 'industrial',   title: 'Industrial Hand Dryers – Extreme Durability',                                 description: 'For factories, workshops, and harsh environments',  parentId: hd.id, sortOrder: 8 },
      { name: 'Energy Saver', slug: 'energy-saver', title: 'Energy Saver Hand Dryers – Eco-Friendly',                                    description: 'Low power consumption for green buildings',         parentId: hd.id, sortOrder: 9 },
    ]);
    console.log('✅ Seeded: 6 parents + 9 Hand Dryer subcategories');
  } catch (error) { console.error('❌ Seeding failed:', error); }
};

module.exports = { Category, seedCategories };