require("dotenv").config();
const sequelize = require("./src/db");
const Product = require("./src/models/Product");

// Admin user ID from your existing product
const ADMIN_ID = "94dae381-b704-4996-86d9-99ea3c250f1b";

// Base URL where your frontend images are served
const IMG = "http://localhost:3000/washroom";

const products = [
  { sku: "AWP-001", name: "PANEL WITH SENSOR TAP BRUSHED SS", category: "Sensor Tap Only", price: 8500, stock: 50, image: `${IMG}/1.webp` },
  { sku: "AWP-002", name: "PANEL WITH SENSOR TAP MIRROR", category: "Sensor Tap Only", price: 8900, stock: 45, image: `${IMG}/2.webp` },
  { sku: "AWP-003", name: "PANEL WITH SENSOR TAP MATTE BLACK", category: "Sensor Tap Only", price: 9200, stock: 40, image: `${IMG}/3.webp` },
  { sku: "AWP-004", name: "PANEL WITH SENSOR TAP ROSE GOLD", category: "Sensor Tap Only", price: 9800, stock: 35, image: `${IMG}/4.webp` },
  { sku: "AWP-005", name: "PANEL WITH SENSOR TAP CHROME", category: "Sensor Tap Only", price: 8700, stock: 55, image: `${IMG}/5.webp` },
  { sku: "AWP-006", name: "PANEL WITH SENSOR TAP GOLD", category: "Sensor Tap Only", price: 10200, stock: 30, image: `${IMG}/6.webp` },
  { sku: "AWP-007", name: "PANEL WITH SENSOR TAP WHITE", category: "Sensor Tap Only", price: 7900, stock: 60, image: `${IMG}/7.webp` },
  { sku: "AWP-008", name: "PANEL WITH SENSOR TAP BLACK", category: "Sensor Tap Only", price: 8100, stock: 50, image: `${IMG}/8.webp` },
  { sku: "AWP-009", name: "PANEL 2-IN-1 SENSOR TAP + SOAP", category: "2-in-1 Panel", price: 12500, stock: 40, image: `${IMG}/9.webp` },
  { sku: "AWP-010", name: "PANEL 2-IN-1 BRUSHED SS", category: "2-in-1 Panel", price: 13000, stock: 35, image: `${IMG}/10.webp` },
  { sku: "AWP-011", name: "PANEL 2-IN-1 MIRROR FINISH", category: "2-in-1 Panel", price: 13500, stock: 30, image: `${IMG}/11.webp` },
  { sku: "AWP-012", name: "PANEL 2-IN-1 MATTE BLACK", category: "2-in-1 Panel", price: 14000, stock: 25, image: `${IMG}/12.webp` },
  { sku: "AWP-013", name: "PANEL 3-IN-1 BRUSHED SS", category: "3-in-1 Panel", price: 18500, stock: 40, image: `${IMG}/13.webp` },
  { sku: "AWP-014", name: "PANEL 3-IN-1 MIRROR FINISH", category: "3-in-1 Panel", price: 19000, stock: 35, image: `${IMG}/14.webp` },
  { sku: "AWP-015", name: "PANEL 3-IN-1 MATTE BLACK", category: "3-in-1 Panel", price: 19500, stock: 30, image: `${IMG}/15.webp` },
  { sku: "AWP-016", name: "PANEL 3-IN-1 ROSE GOLD", category: "3-in-1 Panel", price: 21000, stock: 20, image: `${IMG}/16.webp` },
  { sku: "AWP-017", name: "PANEL 3-IN-1 CHROME", category: "3-in-1 Panel", price: 19800, stock: 25, image: `${IMG}/17.webp` },
  { sku: "AWP-018", name: "PANEL 3-IN-1 GOLD PVD", category: "3-in-1 Panel", price: 22500, stock: 15, image: `${IMG}/18.webp` },
  { sku: "AWP-019", name: "PANEL 3-IN-1 WHITE", category: "3-in-1 Panel", price: 17500, stock: 40, image: `${IMG}/19.webp` },
  { sku: "AWP-020", name: "PANEL 3-IN-1 GUNMETAL", category: "3-in-1 Panel", price: 20500, stock: 20, image: `${IMG}/20.webp` },
  { sku: "AWP-T21E", name: "PANEL WITH SENSOR TAP BRUSHED", category: "Sensor Tap Only", price: 8500, stock: 50, image: `${IMG}/21.webp` },
  { sku: "AWP-T22E", name: "PANEL WITH SENSOR TAP MIRROR SS", category: "Sensor Tap Only", price: 9000, stock: 45, image: `${IMG}/22.webp` },
  { sku: "AWP-T23E", name: "PANEL WITH SENSOR TAP MATTE BLACK", category: "Sensor Tap Only", price: 9200, stock: 40, image: `${IMG}/23.webp` },
  { sku: "AWP-T24E", name: "PANEL WITH SENSOR TAP ROSE GOLD", category: "Sensor Tap Only", price: 9800, stock: 35, image: `${IMG}/24.webp` },
  { sku: "AWP-T25E", name: "PANEL WITH SENSOR TAP CHROME", category: "Sensor Tap Only", price: 8700, stock: 55, image: `${IMG}/25.webp` },
  { sku: "AWP-T26E", name: "PANEL WITH SENSOR TAP GOLD", category: "Sensor Tap Only", price: 10200, stock: 30, image: `${IMG}/26.webp` },
  { sku: "AWP-T27E", name: "PANEL WITH SENSOR TAP WHITE", category: "Sensor Tap Only", price: 7900, stock: 60, image: `${IMG}/27.webp` },
  { sku: "AWP-T28E", name: "PANEL WITH SENSOR TAP GUNMETAL", category: "Sensor Tap Only", price: 9500, stock: 40, image: `${IMG}/28.webp` },
  { sku: "AWP-T29E", name: "PANEL WITH SENSOR TAP BLACK MATTE", category: "Sensor Tap Only", price: 8800, stock: 45, image: `${IMG}/29.webp` },
  { sku: "AWP-T25-COP", name: "PANEL WITH SENSOR TAP COPPER", category: "Sensor Tap Only", price: 10500, stock: 30, image: `${IMG}/30.webp` },
  { sku: "AWP-T26-BRZ", name: "PANEL WITH SENSOR TAP BRONZE", category: "Sensor Tap Only", price: 10200, stock: 28, image: `${IMG}/31.webp` },
  { sku: "AWP-T27-SAT", name: "PANEL WITH SENSOR TAP SATIN", category: "Sensor Tap Only", price: 9800, stock: 35, image: `${IMG}/32.webp` },
  { sku: "AWP-LUX1", name: "LUXURY DESIGNER PANEL GOLD FINISH", category: "Luxury Designer", price: 35000, stock: 15, image: `${IMG}/33.webp` },
  { sku: "AWP-LUX2", name: "LUXURY DESIGNER PANEL PLATINUM", category: "Luxury Designer", price: 38000, stock: 12, image: `${IMG}/34.webp` },
  { sku: "AWP-LUX3", name: "LUXURY DESIGNER PANEL DIAMOND", category: "Luxury Designer", price: 42000, stock: 8, image: `${IMG}/35.webp` },
  { sku: "AWP-LUX4", name: "LUXURY DESIGNER PANEL CHAMPAGNE", category: "Luxury Designer", price: 36000, stock: 10, image: `${IMG}/36.webp` },
  { sku: "AWP-LUX5", name: "LUXURY DESIGNER PANEL TITANIUM", category: "Luxury Designer", price: 45000, stock: 6, image: `${IMG}/37.webp` },
  { sku: "AWP-LUX6", name: "LUXURY DESIGNER PANEL MATTE WHITE", category: "Luxury Designer", price: 32000, stock: 14, image: `${IMG}/38.webp` },
  { sku: "AWP-LUX7", name: "LUXURY DESIGNER PANEL WOOD FINISH", category: "Luxury Designer", price: 34000, stock: 10, image: `${IMG}/39.webp` },
  { sku: "AWP-LUX8", name: "LUXURY DESIGNER PANEL MARBLE FINISH", category: "Luxury Designer", price: 37000, stock: 8, image: `${IMG}/40.webp` },
  { sku: "AWP-COM1", name: "COMMERCIAL GRADE PANEL HEAVY DUTY", category: "Commercial Grade", price: 28000, stock: 20, image: `${IMG}/41.webp` },
  { sku: "AWP-COM2", name: "COMMERCIAL PANEL HIGH SPEED DRYER", category: "Commercial Grade", price: 22000, stock: 25, image: `${IMG}/42.webp` },
  { sku: "AWP-COM3", name: "COMMERCIAL PANEL DUAL DRYER", category: "Commercial Grade", price: 32000, stock: 15, image: `${IMG}/43.webp` },
  { sku: "AWP-COM4", name: "COMMERCIAL PANEL WITH UV SANITIZER", category: "Commercial Grade", price: 30000, stock: 18, image: `${IMG}/44.webp` },
  { sku: "AWP-COM5", name: "COMMERCIAL PANEL TOUCHLESS SYSTEM", category: "Commercial Grade", price: 26000, stock: 22, image: `${IMG}/45.webp` },
  { sku: "AWP-COM6", name: "COMMERCIAL PANEL SMART CONTROL", category: "Commercial Grade", price: 29000, stock: 16, image: `${IMG}/46.webp` },
  { sku: "AWP-COM7", name: "COMMERCIAL PANEL ENERGY SAVER", category: "Commercial Grade", price: 24000, stock: 20, image: `${IMG}/47.webp` },
  { sku: "AWP-COM8", name: "COMMERCIAL PANEL ALL WEATHER", category: "Commercial Grade", price: 27000, stock: 14, image: `${IMG}/48.webp` },
  { sku: "AWP-HC1", name: "HEALTHCARE PANEL WITH UV-C", category: "Healthcare Series", price: 35000, stock: 12, image: `${IMG}/49.webp` },
  { sku: "AWP-HC2", name: "HEALTHCARE PANEL ANTIMICROBIAL", category: "Healthcare Series", price: 33000, stock: 14, image: `${IMG}/50.webp` },
  { sku: "AWP-HC3", name: "HEALTHCARE PANEL HEPA FILTER", category: "Healthcare Series", price: 38000, stock: 10, image: `${IMG}/51.webp` },
  { sku: "AWP-HC4", name: "HEALTHCARE PANEL SURGICAL GRADE", category: "Healthcare Series", price: 42000, stock: 6, image: `${IMG}/52.webp` },
  { sku: "AWP-EDU1", name: "EDUCATIONAL PANEL DURABLE", category: "Educational Series", price: 18000, stock: 30, image: `${IMG}/53.webp` },
  { sku: "AWP-EDU2", name: "EDUCATIONAL PANEL KIDS FRIENDLY", category: "Educational Series", price: 16000, stock: 35, image: `${IMG}/54.webp` },
  { sku: "AWP-EDU3", name: "EDUCATIONAL PANEL WATER SAVER", category: "Educational Series", price: 14000, stock: 40, image: `${IMG}/55.webp` },
  { sku: "AWP-EDU4", name: "EDUCATIONAL PANEL HAND DRYER", category: "Educational Series", price: 15000, stock: 38, image: `${IMG}/56.webp` },
  { sku: "AWP-SPT1", name: "SPORTS FACILITY PANEL HEAVY DUTY", category: "Sports Series", price: 26000, stock: 20, image: `${IMG}/57.webp` },
  { sku: "AWP-SPT2", name: "SPORTS FACILITY HIGH SPEED DRYER", category: "Sports Series", price: 24000, stock: 22, image: `${IMG}/58.webp` },
  { sku: "AWP-SPT3", name: "SPORTS FACILITY LOCKER ROOM", category: "Sports Series", price: 20000, stock: 25, image: `${IMG}/59.webp` },
  { sku: "AWP-SPT4", name: "SPORTS FACILITY POOL AREA", category: "Sports Series", price: 28000, stock: 18, image: `${IMG}/60.webp` },
];

const run = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to database");

    const records = products.map(p => ({
      name: p.name,
      description: p.category,
      price: p.price,
      comparePrice: 0,
      category: p.category,
      brand: "AMTECH",
      images: [p.image],
      stock: p.stock,
      sku: p.sku,
      status: "active",
      tags: [],
      createdBy: ADMIN_ID,
    }));

    await Product.bulkCreate(records, { ignoreDuplicates: true });
    console.log(`✅ Successfully inserted ${records.length} products!`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", err.message);
    process.exit(1);
  }
};

run();