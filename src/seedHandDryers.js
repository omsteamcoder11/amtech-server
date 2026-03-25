// server/src/seedHandDryers.js
// Run: node src/seedHandDryers.js
// Seeds all 60 products EXACTLY matching handDryersData.ts

require('dotenv').config();
const sequelize = require('./db');
const { Category } = require('./models/categoryModel');
const HandDryerProduct = require('./models/HandDryerProducts');
const { Op } = require('sequelize');

// ── EXACT data from handDryersData.ts ─────────────────────────────────────────
const products = [
  // InstaJet Pro (1-8)
  { id:1,  series:"InstaJet Pro", model:"Hand Dryer A4: 65 CP PRO AW", desc:"INSTAJET PRO HAND DRYER SS MARSH FINISH",  image:"/handdryer/1.webp",  rating:4.9, reviews:1245, badge:"BESTSELLER", badgeColor:"bg-amber-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Time",value:"10-12 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless DC Motor","Power Consumption":"1200W","Air Speed":"140 mph (63 m/s)","Drying Time":"10-12 seconds","Filtration":"HEPA H13 (99.97%)","Noise Level":"65 dB","Material":"SS304 Stainless Steel","IP Rating":"IP23","Warranty":"5 Years Comprehensive","Dimensions":"250 x 150 x 300 mm","Weight":"4.5 kg","Voltage":"220-240V AC","Frequency":"50/60 Hz","Motor Life":"50,000+ hours"},
    features:["High-speed brushless motor for rapid drying","HEPA H13 filtration removes 99.97% of bacteria","Energy efficient - 80% less than paper towels","Low noise operation at just 65 dB","Auto sensor activation with touchless operation","Anti-fingerprint stainless steel finish","Overheat protection with automatic shutoff","Easy maintenance with removable filter"]},

  { id:2,  series:"InstaJet Pro", model:"Hand Dryer A4: 65 CP PRO AW", desc:"INSTAJET PRO HAND DRYER IN FRG SOVER",    image:"/handdryer/2.webp",  rating:4.8, reviews:987,  badge:"PREMIUM",    badgeColor:"bg-purple-500",
    specs:[{label:"Speed",value:"135 mph"},{label:"Time",value:"11-13 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless DC Motor","Power Consumption":"1150W","Air Speed":"135 mph","Drying Time":"11-13 seconds","Filtration":"HEPA H13","Noise Level":"67 dB","Material":"SS304","IP Rating":"IP23","Warranty":"5 Years","Dimensions":"250 x 150 x 300 mm","Weight":"4.3 kg","Voltage":"220-240V AC","Frequency":"50/60 Hz"},
    features:["Premium finish with anti-fingerprint coating","HEPA filtration for hygienic drying","Energy saving mode","Quiet operation","Touchless activation"]},

  { id:3,  series:"InstaJet Pro", model:"Hand Dryer A4: 65 CP PRO V",  desc:"INSTAJET PRO HAND DRYER WHITE STEEL COVER", image:"/handdryer/3.webp", rating:4.7, reviews:756, badge:"COMMERCIAL", badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"130 mph"},{label:"Time",value:"12-14 sec"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Universal Motor","Power Consumption":"1100W","Air Speed":"130 mph","Drying Time":"12-14 seconds","Filtration":"Standard Filter","Noise Level":"70 dB","Material":"ABS with Steel Cover","IP Rating":"IP21","Warranty":"3 Years","Dimensions":"240 x 140 x 280 mm","Weight":"3.8 kg","Voltage":"220-240V AC"},
    features:["Durable ABS body with steel cover","Compact design for small spaces","Easy installation","Cost-effective solution","Reliable performance"]},

  { id:4,  series:"InstaJet Pro", model:"Hand Dryer A4: 65 CP PRO AW", desc:"INSTAJET PRO HAND DRYER SS MARSH FINISH",  image:"/handdryer/4.webp",  rating:4.8, reviews:654,  badge:"PREMIUM",    badgeColor:"bg-purple-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Time",value:"10-12 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless DC Motor","Power Consumption":"1200W","Air Speed":"140 mph","Drying Time":"10-12 seconds","Filtration":"HEPA H13","Noise Level":"65 dB","Material":"SS304 Marsh Finish","IP Rating":"IP23","Warranty":"5 Years","Dimensions":"250 x 150 x 300 mm","Weight":"4.5 kg","Voltage":"220-240V AC"},
    features:["Premium marsh finish stainless steel","High-speed drying technology","HEPA filtration for hygiene","Energy efficient operation","5 year comprehensive warranty"]},

  { id:5,  series:"InstaJet Pro", model:"Hand Dryer A4: 75 CP PRO",    desc:"INSTAJET PRO HIGH SPEED HAND DRYER",        image:"/handdryer/5.webp",  rating:4.9, reviews:543,  badge:"HIGH SPEED",  badgeColor:"bg-red-500",
    specs:[{label:"Speed",value:"150 mph"},{label:"Time",value:"8-10 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Digital Brushless","Power Consumption":"1300W","Air Speed":"150 mph","Drying Time":"8-10 seconds","Filtration":"HEPA H14","Noise Level":"68 dB","Material":"SS304","Warranty":"5 Years"},
    features:["Ultra high-speed drying","HEPA H14 medical grade filter","Digital motor technology","Energy efficient"]},

  { id:6,  series:"InstaJet Pro", model:"Hand Dryer A4: 85 CP PRO",    desc:"INSTAJET PRO WITH UV SANITIZER",            image:"/handdryer/6.webp",  rating:5.0, reviews:432,  badge:"UV-C",        badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Feature",value:"UV-C"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless DC","Power Consumption":"1200W","Air Speed":"140 mph","UV Sanitization":"Yes","Filtration":"HEPA H13 + UV","Material":"SS304","Warranty":"5 Years"},
    features:["Integrated UV-C sanitization","HEPA filtration","Complete hygiene solution","Hospital grade"]},

  { id:7,  series:"InstaJet Pro", model:"Hand Dryer A4: 65 CP PRO BLK", desc:"INSTAJET PRO MATTE BLACK FINISH",          image:"/handdryer/7.webp",  rating:4.8, reviews:321,  badge:"BLACK",       badgeColor:"bg-gray-800",
    specs:[{label:"Speed",value:"140 mph"},{label:"Finish",value:"Black"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless DC","Power Consumption":"1200W","Air Speed":"140 mph","Finish":"Matte Black","Material":"SS304 Black Coated","Warranty":"5 Years"},
    features:["Sleek matte black finish","Modern design","HEPA filtration","Quiet operation"]},

  { id:8,  series:"InstaJet Pro", model:"Hand Dryer A4: 65 CP PRO GD",  desc:"INSTAJET PRO GOLD FINISH",                image:"/handdryer/8.webp",  rating:4.9, reviews:234,  badge:"GOLD",        badgeColor:"bg-amber-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Finish",value:"Gold"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless DC","Power Consumption":"1200W","Air Speed":"140 mph","Finish":"Polished Gold","Material":"SS304 Gold PVD","Warranty":"5 Years"},
    features:["Premium gold finish","Luxury appearance","High performance","5 year warranty"]},

  // V Jet (9-16)
  { id:9,  series:"V Jet", model:"Hand Dryer A4V V2 (C)", desc:"V JET HAND DRYER IN CREW WITH HEPA FILTERS", image:"/handdryer/9.webp",  rating:4.7, reviews:543, badge:"V-SERIES",  badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Time",value:"13-15 sec"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"High-Speed Motor","Power Consumption":"1050W","Air Speed":"125 mph","Drying Time":"13-15 seconds","Filtration":"HEPA Filter","Noise Level":"68 dB","Material":"ABS Plastic","IP Rating":"IP21","Warranty":"3 Years","Dimensions":"230 x 130 x 270 mm","Weight":"3.2 kg","Voltage":"220-240V AC"},
    features:["Compact V-shaped design","HEPA filtration system","Energy efficient operation","Low maintenance","Ideal for medium traffic areas"]},

  { id:10, series:"V Jet", model:"Hand Dryer A4V V2 (C)", desc:"V JET HAND DRYER WITH HEPA FILTERS",         image:"/handdryer/10.webp", rating:4.6, reviews:432, badge:"V-SERIES",  badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Time",value:"13-15 sec"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"High-Speed Motor","Power Consumption":"1050W","Air Speed":"125 mph","Drying Time":"13-15 seconds","Filtration":"HEPA Filter","Noise Level":"68 dB","Material":"ABS Plastic","IP Rating":"IP21","Warranty":"3 Years","Dimensions":"230 x 130 x 270 mm","Weight":"3.2 kg"},
    features:["Sleek V-shaped design","Efficient drying performance","Easy installation","Cost-effective solution"]},

  { id:11, series:"V Jet", model:"Hand Dryer A4V V3", desc:"V JET HAND DRYER STAINLESS STEEL",              image:"/handdryer/11.webp", rating:4.8, reviews:321, badge:"V-SERIES",  badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"130 mph"},{label:"Material",value:"SS304"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"High-Speed Motor","Power Consumption":"1100W","Air Speed":"130 mph","Material":"SS304","Filtration":"HEPA","Warranty":"3 Years"},
    features:["Stainless steel V Jet","Premium finish","HEPA filtration","Durable"]},

  { id:12, series:"V Jet", model:"Hand Dryer A4V V4", desc:"V JET HAND DRYER BLACK FINISH",                 image:"/handdryer/12.webp", rating:4.7, reviews:234, badge:"V-SERIES",  badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Color",value:"Black"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"High-Speed Motor","Power Consumption":"1050W","Air Speed":"125 mph","Finish":"Matte Black","Filtration":"HEPA","Warranty":"3 Years"},
    features:["Black V Jet design","Modern look","HEPA filtration","Energy efficient"]},

  { id:13, series:"V Jet", model:"Hand Dryer A4V V5", desc:"V JET HAND DRYER WHITE",                        image:"/handdryer/13.webp", rating:4.5, reviews:187, badge:"V-SERIES",  badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Color",value:"White"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"1000W","Air Speed":"120 mph","Finish":"Gloss White","Filtration":"Standard","Warranty":"3 Years"},
    features:["White V Jet","Clean appearance","Budget friendly","Reliable"]},

  { id:14, series:"V Jet", model:"Hand Dryer A4V V6", desc:"V JET HAND DRYER COMPACT",                      image:"/handdryer/14.webp", rating:4.4, reviews:156, badge:"COMPACT",    badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"115 mph"},{label:"Size",value:"Compact"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"900W","Air Speed":"115 mph","Dimensions":"200 x 110 x 240 mm","Weight":"2.5 kg","Warranty":"2 Years"},
    features:["Compact size","Small spaces","Easy installation"]},

  { id:15, series:"V Jet", model:"Hand Dryer A4V V7", desc:"V JET HAND DRYER LOW NOISE",                    image:"/handdryer/15.webp", rating:4.6, reviews:134, badge:"SILENT",     badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Noise",value:"58 dB"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Quiet Motor","Power Consumption":"1000W","Air Speed":"120 mph","Noise Level":"58 dB","Filtration":"HEPA","Warranty":"3 Years"},
    features:["Ultra quiet operation","Office friendly","HEPA filtration","Energy efficient"]},

  { id:16, series:"V Jet", model:"Hand Dryer A4V V8", desc:"V JET HAND DRYER WITH TIMER",                   image:"/handdryer/16.webp", rating:4.5, reviews:98,  badge:"TIMER",      badgeColor:"bg-orange-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Feature",value:"Timer"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"High-Speed Motor","Power Consumption":"1050W","Air Speed":"125 mph","Timer":"Programmable","Filtration":"HEPA","Warranty":"3 Years"},
    features:["Programmable timer","Usage control","HEPA filtration","Commercial use"]},

  // Dual Jet (17-24)
  { id:17, series:"Dual Jet", model:"Hand Dryer A4H M3", desc:"DUAL JET HAND DRYER IN CREW",               image:"/handdryer/17.webp", rating:4.9, reviews:876, badge:"HEAVY DUTY", badgeColor:"bg-red-500",
    specs:[{label:"Speed",value:"160 mph"},{label:"Time",value:"8-10 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Brushless Motors","Power Consumption":"1800W","Air Speed":"160 mph","Drying Time":"8-10 seconds","Filtration":"HEPA H13 Dual Filter","Noise Level":"72 dB","Material":"SS304","IP Rating":"IP23","Warranty":"5 Years","Dimensions":"300 x 180 x 320 mm","Weight":"5.8 kg","Voltage":"220-240V AC"},
    features:["Dual motor technology for ultra-fast drying","Ideal for high traffic areas","Heavy-duty construction","Advanced HEPA filtration","Industrial grade performance"]},

  { id:18, series:"Dual Jet", model:"Hand Dryer A4H M3", desc:"DUAL JET HAND DRYER IN WHITE ASG",           image:"/handdryer/18.webp", rating:4.8, reviews:654, badge:"HEAVY DUTY", badgeColor:"bg-red-500",
    specs:[{label:"Speed",value:"155 mph"},{label:"Time",value:"9-11 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Motors","Power Consumption":"1700W","Air Speed":"155 mph","Drying Time":"9-11 seconds","Filtration":"HEPA H13","Noise Level":"70 dB","Material":"ABS with Steel","IP Rating":"IP23","Warranty":"5 Years","Dimensions":"290 x 170 x 310 mm","Weight":"5.2 kg"},
    features:["Powerful dual motor system","Fast drying performance","Durable construction","Suitable for commercial use"]},

  { id:19, series:"Dual Jet", model:"Hand Dryer A4H M4", desc:"DUAL JET HAND DRYER STAINLESS STEEL",        image:"/handdryer/19.webp", rating:4.9, reviews:543, badge:"PREMIUM",    badgeColor:"bg-purple-500",
    specs:[{label:"Speed",value:"165 mph"},{label:"Material",value:"SS304"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Brushless","Power Consumption":"1900W","Air Speed":"165 mph","Drying Time":"7-9 seconds","Material":"SS304","Filtration":"HEPA H14","Warranty":"5 Years"},
    features:["Ultra fast 7 second drying","Medical grade HEPA H14","All stainless steel","Commercial heavy duty"]},

  { id:20, series:"Dual Jet", model:"Hand Dryer A4H M5", desc:"DUAL JET HAND DRYER BLACK",                  image:"/handdryer/20.webp", rating:4.8, reviews:432, badge:"BLACK",       badgeColor:"bg-gray-800",
    specs:[{label:"Speed",value:"160 mph"},{label:"Color",value:"Black"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Motors","Power Consumption":"1800W","Air Speed":"160 mph","Finish":"Matte Black","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Sleek black dual jet","High speed drying","Modern design","Commercial grade"]},

  { id:21, series:"Dual Jet", model:"Hand Dryer A4H M6", desc:"DUAL JET HAND DRYER GOLD",                   image:"/handdryer/21.webp", rating:4.9, reviews:321, badge:"GOLD",        badgeColor:"bg-amber-500",
    specs:[{label:"Speed",value:"160 mph"},{label:"Finish",value:"Gold"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Motors","Power Consumption":"1800W","Air Speed":"160 mph","Finish":"Polished Gold","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Luxury gold finish","Powerful dual motors","Premium appearance","5 year warranty"]},

  { id:22, series:"Dual Jet", model:"Hand Dryer A4H M7", desc:"DUAL JET HAND DRYER WITH UV",                image:"/handdryer/22.webp", rating:5.0, reviews:234, badge:"UV-C",        badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"160 mph"},{label:"Feature",value:"UV-C"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Motors","Power Consumption":"1900W","Air Speed":"160 mph","UV Sanitization":"Yes","Filtration":"HEPA H13 + UV","Warranty":"5 Years"},
    features:["UV-C sanitization","Dual motors","Complete hygiene","Hospital grade"]},

  { id:23, series:"Dual Jet", model:"Hand Dryer A4H M8", desc:"DUAL JET HAND DRYER INDUSTRIAL",             image:"/handdryer/23.webp", rating:4.9, reviews:187, badge:"INDUSTRIAL",  badgeColor:"bg-red-600",
    specs:[{label:"Speed",value:"170 mph"},{label:"Grade",value:"Industrial"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Industrial Dual Motors","Power Consumption":"2200W","Air Speed":"170 mph","Drying Time":"6-8 seconds","Material":"Heavy Duty SS","Filtration":"HEPA H14","Warranty":"5 Years"},
    features:["Industrial grade","Ultra fast drying","Heavy duty construction","Factory use"]},

  { id:24, series:"Dual Jet", model:"Hand Dryer A4H M9", desc:"DUAL JET HAND DRYER WITH DISPLAY",           image:"/handdryer/24.webp", rating:4.8, reviews:156, badge:"DIGITAL",     badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"160 mph"},{label:"Display",value:"LCD"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Dual Motors","Power Consumption":"1800W","Air Speed":"160 mph","Display":"LCD Screen","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Digital display","Usage counter","Temperature display","Smart features"]},

  // SlimJet Pro (25-32)
  { id:25, series:"SlimJet Pro", model:"Hand Dryer A4S 85 (RP)", desc:"SLIMJET PRO HAND DRYER SS FUSION COVER", image:"/handdryer/25.webp", rating:4.7, reviews:543, badge:"SLIM", badgeColor:"bg-indigo-500",
    specs:[{label:"Speed",value:"130 mph"},{label:"Time",value:"12-14 sec"},{label:"Warranty",value:"4 Years"}],
    fullSpecs:{"Motor Type":"Brushless Motor","Power Consumption":"1100W","Air Speed":"130 mph","Drying Time":"12-14 seconds","Filtration":"HEPA Filter","Noise Level":"66 dB","Material":"SS Fusion Cover","IP Rating":"IP22","Warranty":"4 Years","Dimensions":"200 x 120 x 400 mm","Weight":"3.5 kg","Voltage":"220-240V AC"},
    features:["Ultra-slim design saves space","Fusion stainless steel cover","Quiet operation","Energy efficient","Perfect for modern washrooms"]},

  { id:26, series:"SlimJet Pro", model:"Hand Dryer A4S 75 (PPD)", desc:"DURA SLIM PRO HAND DRYER",           image:"/handdryer/26.webp", rating:4.6, reviews:432, badge:"SLIM",     badgeColor:"bg-indigo-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Time",value:"13-15 sec"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"1000W","Air Speed":"120 mph","Drying Time":"13-15 seconds","Filtration":"Standard Filter","Noise Level":"68 dB","Material":"Durable ABS","IP Rating":"IP21","Warranty":"3 Years","Dimensions":"190 x 110 x 380 mm","Weight":"3.0 kg"},
    features:["Slim profile design","Durable construction","Easy to install","Cost-effective solution"]},

  { id:27, series:"SlimJet Pro", model:"Hand Dryer A4S 75 (PPD)", desc:"DURA SLIM PRO HAND DRYER",           image:"/handdryer/27.webp", rating:4.5, reviews:321, badge:"SLIM",     badgeColor:"bg-indigo-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Time",value:"13-15 sec"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"1000W","Air Speed":"120 mph","Drying Time":"13-15 seconds","Filtration":"Standard Filter","Noise Level":"68 dB","Material":"Durable ABS","IP Rating":"IP21","Warranty":"3 Years","Dimensions":"190 x 110 x 380 mm","Weight":"3.0 kg"},
    features:["Space-saving slim design","Reliable performance","Easy maintenance","Great value for money"]},

  { id:28, series:"SlimJet Pro", model:"Hand Dryer A4S 95 (RP)", desc:"SLIMJET PRO STAINLESS STEEL",         image:"/handdryer/28.webp", rating:4.8, reviews:234, badge:"PREMIUM",  badgeColor:"bg-purple-500",
    specs:[{label:"Speed",value:"135 mph"},{label:"Material",value:"SS304"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless Motor","Power Consumption":"1150W","Air Speed":"135 mph","Material":"SS304","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["All stainless steel slim","HEPA filtration","Premium quality","5 year warranty"]},

  { id:29, series:"SlimJet Pro", model:"Hand Dryer A4S 85 BLK", desc:"SLIMJET PRO MATTE BLACK",              image:"/handdryer/29.webp", rating:4.7, reviews:187, badge:"BLACK",    badgeColor:"bg-gray-800",
    specs:[{label:"Speed",value:"130 mph"},{label:"Color",value:"Black"},{label:"Warranty",value:"4 Years"}],
    fullSpecs:{"Motor Type":"Brushless Motor","Power Consumption":"1100W","Air Speed":"130 mph","Finish":"Matte Black","Filtration":"HEPA","Warranty":"4 Years"},
    features:["Sleek black slim design","Modern appearance","Space saving","HEPA filtration"]},

  { id:30, series:"SlimJet Pro", model:"Hand Dryer A4S 85 GD", desc:"SLIMJET PRO GOLD FINISH",               image:"/handdryer/30.webp", rating:4.8, reviews:156, badge:"GOLD",     badgeColor:"bg-amber-500",
    specs:[{label:"Speed",value:"130 mph"},{label:"Finish",value:"Gold"},{label:"Warranty",value:"4 Years"}],
    fullSpecs:{"Motor Type":"Brushless Motor","Power Consumption":"1100W","Air Speed":"130 mph","Finish":"Polished Gold","Filtration":"HEPA","Warranty":"4 Years"},
    features:["Luxury gold slim","Elegant design","Space saving","Premium finish"]},

  { id:31, series:"SlimJet Pro", model:"Hand Dryer A4S 85 UV", desc:"SLIMJET PRO WITH UV SANITIZER",         image:"/handdryer/31.webp", rating:4.9, reviews:134, badge:"UV-C",     badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"130 mph"},{label:"Feature",value:"UV-C"},{label:"Warranty",value:"4 Years"}],
    fullSpecs:{"Motor Type":"Brushless Motor","Power Consumption":"1150W","Air Speed":"130 mph","UV Sanitization":"Yes","Filtration":"HEPA + UV","Warranty":"4 Years"},
    features:["Slim design with UV","Complete hygiene","Space saving","Advanced technology"]},

  { id:32, series:"SlimJet Pro", model:"Hand Dryer A4S 75 LP", desc:"SLIMJET PRO LOW POWER",                 image:"/handdryer/32.webp", rating:4.5, reviews:98,  badge:"ECO",      badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"115 mph"},{label:"Power",value:"800W"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Efficient Motor","Power Consumption":"800W","Air Speed":"115 mph","Drying Time":"15-17 seconds","Filtration":"Standard","Warranty":"3 Years"},
    features:["Ultra low power consumption","Energy saving","Slim design","Eco friendly"]},

  // Compact (33-40)
  { id:33, series:"Compact", model:"Hand Dryer C1", desc:"COMPACT HAND DRYER WHITE",                         image:"/handdryer/33.webp", rating:4.4, reviews:234, badge:"COMPACT",   badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"110 mph"},{label:"Size",value:"Small"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"900W","Air Speed":"110 mph","Dimensions":"180 x 100 x 220 mm","Weight":"2.2 kg","Warranty":"2 Years"},
    features:["Compact size for small washrooms","Easy installation","Budget friendly","Reliable performance"]},

  { id:34, series:"Compact", model:"Hand Dryer C2", desc:"COMPACT HAND DRYER BLACK",                         image:"/handdryer/34.webp", rating:4.3, reviews:187, badge:"COMPACT",   badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"110 mph"},{label:"Color",value:"Black"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"900W","Air Speed":"110 mph","Finish":"Matte Black","Dimensions":"180 x 100 x 220 mm","Warranty":"2 Years"},
    features:["Compact black design","Space saving","Modern look","Affordable"]},

  { id:35, series:"Compact", model:"Hand Dryer C3", desc:"COMPACT HAND DRYER SS",                            image:"/handdryer/35.webp", rating:4.5, reviews:156, badge:"COMPACT",   badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"115 mph"},{label:"Material",value:"SS"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"950W","Air Speed":"115 mph","Material":"SS304","Dimensions":"180 x 100 x 220 mm","Warranty":"3 Years"},
    features:["Compact stainless steel","Durable","Space saving","Premium feel"]},

  { id:36, series:"Compact", model:"Hand Dryer C4", desc:"COMPACT HAND DRYER WITH HEPA",                     image:"/handdryer/36.webp", rating:4.6, reviews:134, badge:"HEPA",      badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"115 mph"},{label:"Filter",value:"HEPA"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"950W","Air Speed":"115 mph","Filtration":"HEPA H13","Dimensions":"180 x 100 x 220 mm","Warranty":"2 Years"},
    features:["Compact with HEPA","Hygienic drying","Space saving","Good for clinics"]},

  { id:37, series:"Compact", model:"Hand Dryer C5", desc:"COMPACT HAND DRYER LOW NOISE",                     image:"/handdryer/37.webp", rating:4.5, reviews:112, badge:"SILENT",    badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"105 mph"},{label:"Noise",value:"55 dB"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Motor Type":"Quiet Motor","Power Consumption":"850W","Air Speed":"105 mph","Noise Level":"55 dB","Dimensions":"180 x 100 x 220 mm","Warranty":"2 Years"},
    features:["Ultra quiet compact","Office friendly","Space saving","Low noise"]},

  { id:38, series:"Compact", model:"Hand Dryer C6", desc:"COMPACT HAND DRYER FAST DRY",                      image:"/handdryer/38.webp", rating:4.4, reviews:98,  badge:"FAST",      badgeColor:"bg-red-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Time",value:"14 sec"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Motor Type":"High Speed Motor","Power Consumption":"1000W","Air Speed":"120 mph","Drying Time":"14 seconds","Dimensions":"180 x 100 x 220 mm","Warranty":"2 Years"},
    features:["Fast drying compact","Small size","Powerful motor","Efficient"]},

  { id:39, series:"Compact", model:"Hand Dryer C7", desc:"COMPACT HAND DRYER WHITE",                         image:"/handdryer/39.webp", rating:4.2, reviews:87,  badge:"ECONOMY",   badgeColor:"bg-gray-500",
    specs:[{label:"Speed",value:"100 mph"},{label:"Power",value:"800W"},{label:"Warranty",value:"1 Year"}],
    fullSpecs:{"Motor Type":"Standard Motor","Power Consumption":"800W","Air Speed":"100 mph","Dimensions":"170 x 90 x 210 mm","Weight":"1.8 kg","Warranty":"1 Year"},
    features:["Economy compact","Budget friendly","Basic drying","Small spaces"]},

  { id:40, series:"Compact", model:"Hand Dryer C8", desc:"COMPACT HAND DRYER MINI",                          image:"/handdryer/40.webp", rating:4.1, reviews:76,  badge:"MINI",      badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"95 mph"},{label:"Size",value:"Mini"},{label:"Warranty",value:"1 Year"}],
    fullSpecs:{"Motor Type":"Mini Motor","Power Consumption":"700W","Air Speed":"95 mph","Dimensions":"150 x 80 x 180 mm","Weight":"1.5 kg","Warranty":"1 Year"},
    features:["Mini size","Very small spaces","Lightweight","Basic function"]},

  // Commercial (41-48)
  { id:41, series:"Commercial", model:"Hand Dryer CM1", desc:"COMMERCIAL HAND DRYER HEAVY DUTY",             image:"/handdryer/41.webp", rating:4.8, reviews:345, badge:"COMMERCIAL", badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Grade",value:"Commercial"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Commercial Grade","Power Consumption":"1500W","Air Speed":"140 mph","Material":"SS304","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Commercial heavy duty","High traffic areas","Durable construction","5 year warranty"]},

  { id:42, series:"Commercial", model:"Hand Dryer CM2", desc:"COMMERCIAL HAND DRYER STAINLESS",              image:"/handdryer/42.webp", rating:4.7, reviews:234, badge:"COMMERCIAL", badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"135 mph"},{label:"Material",value:"SS304"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Commercial Motor","Power Consumption":"1400W","Air Speed":"135 mph","Material":"SS304","Filtration":"HEPA","Warranty":"5 Years"},
    features:["All stainless steel","Commercial use","Vandal resistant","Long life"]},

  { id:43, series:"Commercial", model:"Hand Dryer CM3", desc:"COMMERCIAL HAND DRYER WITH TIMER",             image:"/handdryer/43.webp", rating:4.6, reviews:187, badge:"TIMER",      badgeColor:"bg-orange-500",
    specs:[{label:"Speed",value:"130 mph"},{label:"Feature",value:"Timer"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Commercial Motor","Power Consumption":"1350W","Air Speed":"130 mph","Timer":"Programmable","Filtration":"HEPA","Warranty":"5 Years"},
    features:["Programmable timer","Commercial settings","Usage control","Energy saving"]},

  { id:44, series:"Commercial", model:"Hand Dryer CM4", desc:"COMMERCIAL HAND DRYER WHITE",                  image:"/handdryer/44.webp", rating:4.5, reviews:156, badge:"COMMERCIAL", badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Color",value:"White"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Commercial Motor","Power Consumption":"1300W","Air Speed":"125 mph","Material":"ABS Commercial","Filtration":"Standard","Warranty":"3 Years"},
    features:["Commercial white","Cost effective","Reliable","Good for malls"]},

  { id:45, series:"Commercial", model:"Hand Dryer CM5", desc:"COMMERCIAL HAND DRYER BLACK",                  image:"/handdryer/45.webp", rating:4.6, reviews:134, badge:"BLACK",       badgeColor:"bg-gray-800",
    specs:[{label:"Speed",value:"130 mph"},{label:"Color",value:"Black"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Commercial Motor","Power Consumption":"1350W","Air Speed":"130 mph","Finish":"Matte Black","Filtration":"HEPA","Warranty":"3 Years"},
    features:["Commercial black","Modern look","HEPA filtration","Durable"]},

  { id:46, series:"Commercial", model:"Hand Dryer CM6", desc:"COMMERCIAL HAND DRYER HIGH SPEED",             image:"/handdryer/46.webp", rating:4.8, reviews:112, badge:"HIGH SPEED",  badgeColor:"bg-red-500",
    specs:[{label:"Speed",value:"150 mph"},{label:"Time",value:"9 sec"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"High Speed Commercial","Power Consumption":"1600W","Air Speed":"150 mph","Drying Time":"9 seconds","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["High speed commercial","Fast drying","Heavy duty","Airports"]},

  { id:47, series:"Commercial", model:"Hand Dryer CM7", desc:"COMMERCIAL HAND DRYER LOW NOISE",              image:"/handdryer/47.webp", rating:4.7, reviews:98,  badge:"SILENT",     badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Noise",value:"60 dB"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Quiet Commercial","Power Consumption":"1300W","Air Speed":"125 mph","Noise Level":"60 dB","Filtration":"HEPA","Warranty":"3 Years"},
    features:["Quiet commercial","Office buildings","HEPA filtration","Professional"]},

  { id:48, series:"Commercial", model:"Hand Dryer CM8", desc:"COMMERCIAL HAND DRYER DIGITAL",                image:"/handdryer/48.webp", rating:4.8, reviews:87,  badge:"DIGITAL",    badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Display",value:"LCD"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Commercial Motor","Power Consumption":"1450W","Air Speed":"140 mph","Display":"Digital LCD","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Digital display","Usage counter","Commercial grade","Smart features"]},

  // Luxury (49-52)
  { id:49, series:"Luxury", model:"Hand Dryer LX1", desc:"LUXURY HAND DRYER GOLD FINISH",                    image:"/handdryer/49.webp", rating:4.9, reviews:76,  badge:"LUXURY",     badgeColor:"bg-amber-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Finish",value:"Gold"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless","Power Consumption":"1200W","Air Speed":"140 mph","Finish":"24K Gold PVD","Material":"SS304 Gold","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["24K gold finish","Luxury design","Premium hotels","Statement piece"]},

  { id:50, series:"Luxury", model:"Hand Dryer LX2", desc:"LUXURY HAND DRYER ROSE GOLD",                      image:"/handdryer/50.webp", rating:4.8, reviews:65,  badge:"ROSE GOLD",  badgeColor:"bg-pink-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Finish",value:"Rose Gold"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless","Power Consumption":"1200W","Air Speed":"140 mph","Finish":"Rose Gold PVD","Material":"SS304","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Rose gold luxury","Elegant design","5 star hotels","Premium performance"]},

  { id:51, series:"Luxury", model:"Hand Dryer LX3", desc:"LUXURY HAND DRYER BRUSHED GOLD",                   image:"/handdryer/51.webp", rating:4.8, reviews:54,  badge:"BRUSHED",    badgeColor:"bg-amber-600",
    specs:[{label:"Speed",value:"140 mph"},{label:"Finish",value:"Brushed Gold"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless","Power Consumption":"1200W","Air Speed":"140 mph","Finish":"Brushed Gold","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Brushed gold finish","Modern luxury","High end venues","Excellent performance"]},

  { id:52, series:"Luxury", model:"Hand Dryer LX4", desc:"LUXURY HAND DRYER CHROME",                         image:"/handdryer/52.webp", rating:4.7, reviews:43,  badge:"CHROME",     badgeColor:"bg-gray-500",
    specs:[{label:"Speed",value:"140 mph"},{label:"Finish",value:"Polished Chrome"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Brushless","Power Consumption":"1200W","Air Speed":"140 mph","Finish":"Polished Chrome","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Mirror chrome finish","Ultra luxury","Designer look","Premium quality"]},

  // Industrial (53-56)
  { id:53, series:"Industrial", model:"Hand Dryer IND1", desc:"INDUSTRIAL HAND DRYER HEAVY DUTY",            image:"/handdryer/53.webp", rating:4.8, reviews:98,  badge:"INDUSTRIAL",  badgeColor:"bg-red-600",
    specs:[{label:"Speed",value:"160 mph"},{label:"Grade",value:"Industrial"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Industrial Motor","Power Consumption":"2000W","Air Speed":"160 mph","Drying Time":"6-8 seconds","Material":"Heavy Duty SS","Filtration":"HEPA H14","IP Rating":"IP65","Warranty":"5 Years"},
    features:["Industrial grade","Factory use","Extreme durability","Fast drying"]},

  { id:54, series:"Industrial", model:"Hand Dryer IND2", desc:"INDUSTRIAL HAND DRYER VANDAL PROOF",          image:"/handdryer/54.webp", rating:4.9, reviews:76,  badge:"VANDAL PROOF", badgeColor:"bg-red-600",
    specs:[{label:"Speed",value:"155 mph"},{label:"Protection",value:"IK10"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Industrial Motor","Power Consumption":"1900W","Air Speed":"155 mph","Impact Rating":"IK10","Material":"Armored SS","Filtration":"HEPA H13","Warranty":"5 Years"},
    features:["Vandal proof","Prison grade","Public facilities","Maximum durability"]},

  { id:55, series:"Industrial", model:"Hand Dryer IND3", desc:"INDUSTRIAL HAND DRYER HIGH POWER",            image:"/handdryer/55.webp", rating:4.8, reviews:65,  badge:"HIGH POWER",  badgeColor:"bg-red-500",
    specs:[{label:"Speed",value:"170 mph"},{label:"Power",value:"2200W"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Industrial Motor","Power Consumption":"2200W","Air Speed":"170 mph","Drying Time":"5-7 seconds","Material":"Heavy Duty","Warranty":"5 Years"},
    features:["Highest power","Ultra fast drying","Industrial use","Extreme performance"]},

  { id:56, series:"Industrial", model:"Hand Dryer IND4", desc:"INDUSTRIAL HAND DRYER ALL WEATHER",           image:"/handdryer/56.webp", rating:4.7, reviews:54,  badge:"ALL WEATHER", badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"150 mph"},{label:"Rating",value:"IP68"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Motor Type":"Industrial Motor","Power Consumption":"1800W","Air Speed":"150 mph","IP Rating":"IP68","Material":"Weatherproof","Warranty":"5 Years"},
    features:["All weather","Outdoor use","Waterproof","Extreme conditions"]},

  // Energy Saver (57-60)
  { id:57, series:"Energy Saver", model:"Hand Dryer ES1", desc:"ENERGY SAVER HAND DRYER ECO",               image:"/handdryer/57.webp", rating:4.6, reviews:87,  badge:"ECO",         badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Power",value:"600W"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Efficient Motor","Power Consumption":"600W","Air Speed":"120 mph","Drying Time":"18-20 seconds","Energy Saving":"50%","Warranty":"3 Years"},
    features:["Ultra low power","Energy saving","Green building","LEED certified"]},

  { id:58, series:"Energy Saver", model:"Hand Dryer ES2", desc:"ENERGY SAVER HAND DRYER SOLAR",             image:"/handdryer/58.webp", rating:4.5, reviews:65,  badge:"SOLAR",       badgeColor:"bg-yellow-500",
    specs:[{label:"Speed",value:"115 mph"},{label:"Power",value:"Solar"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"DC Motor","Power Source":"Solar Compatible","Air Speed":"115 mph","Power Consumption":"500W","Warranty":"3 Years"},
    features:["Solar compatible","Off grid","Sustainable","Eco friendly"]},

  { id:59, series:"Energy Saver", model:"Hand Dryer ES3", desc:"ENERGY SAVER HAND DRYER SMART",             image:"/handdryer/59.webp", rating:4.7, reviews:54,  badge:"SMART",       badgeColor:"bg-blue-500",
    specs:[{label:"Speed",value:"125 mph"},{label:"Feature",value:"Smart"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Smart Motor","Power Consumption":"700W","Air Speed":"125 mph","Smart Features":"Usage Tracking","Warranty":"3 Years"},
    features:["Smart energy management","Usage analytics","Optimized drying","IoT ready"]},

  { id:60, series:"Energy Saver", model:"Hand Dryer ES4", desc:"ENERGY SAVER HAND DRYER AUTO",              image:"/handdryer/60.webp", rating:4.6, reviews:43,  badge:"AUTO",        badgeColor:"bg-green-500",
    specs:[{label:"Speed",value:"120 mph"},{label:"Sensor",value:"Auto"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Motor Type":"Efficient Motor","Power Consumption":"650W","Air Speed":"120 mph","Sensor":"Intelligent","Auto Shutoff":"Yes","Warranty":"3 Years"},
    features:["Intelligent sensor","Auto power adjustment","Maximum efficiency","Energy star rated"]},
];

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ DB connected');
    await sequelize.sync({ alter: false });
    console.log('✅ Models synced');

    const count = await HandDryerProduct.count();
    if (count > 0) {
      console.log(`✅ Already seeded (${count} products). Skipping.`);
      process.exit(0);
    }

    // Get subcategories and map series name → categoryId
    const subcategories = await Category.findAll({
      where: { parentId: { [Op.ne]: null } }
    });
    const seriesMap = {};
    subcategories.forEach(sub => { seriesMap[sub.name] = sub.id; });
    console.log('📦 Series → Category mapping:', seriesMap);

    const productsWithCategory = products.map((p, idx) => ({
      ...p,
      categoryId: seriesMap[p.series] || null,
      sortOrder: idx + 1
    }));

    await HandDryerProduct.bulkCreate(productsWithCategory);
    console.log(`✅ Seeded ${productsWithCategory.length} products — exact match to handDryersData.ts!`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();