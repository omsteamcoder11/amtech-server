// server/src/seedUrinalSensors.js
// Run: node src/seedUrinalSensors.js

require('dotenv').config();
const sequelize = require('./db');
const { Category } = require('./models/categoryModel');
const UrinalSensorProduct = require('./models/UrinalSensorProduct');
const { Op } = require('sequelize');

const products = [
  // Automatic (1-8)
  { id:1,  series:"Automatic", model:"AUS-01E / AUS-01B", desc:"WALL MOUNT URINAL SENSOR WITH SS COVER",   image:"/urinalsensor/1.webp",  rating:4.8, reviews:876,  badge:"BESTSELLER",  badgeColor:"bg-amber-500",
    specs:[{label:"Type",value:"Wall Mount"},{label:"Power",value:"Battery/AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-01","Power Source":"DC 6V (4xAA) / AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm adjustable","Material":"ABS with SS Cover","IP Rating":"IP65","Battery Life":"1 Year (with 100 uses/day)","Flush Time":"5-20 seconds adjustable","Water Consumption":"1.5L per flush","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Operating Temp":"0°C to 50°C","Warranty":"5 Years"},
    features:["Touchless flushing for improved hygiene","Adjustable flush time for water conservation","Stainless steel cover for durability","Low battery indicator with audible alert","Easy installation with surface mount","Vandal-resistant design for public spaces","Manual override button for emergencies","Self-cleaning filter prevents blockages"]},

  { id:2,  series:"Automatic", model:"AUS-02E / AUS-02B", desc:"CONCEALED URINAL SENSOR FLUSH VALVE",      image:"/urinalsensor/2.webp",  rating:4.7, reviews:654,  badge:"CONCEALED",   badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-02","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Water Consumption":"1.5L per flush","Dimensions":"100 x 60 x 60 mm (sensor)","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Concealed design for clean aesthetics","Touchless infrared sensor","Adjustable flush timing","Easy installation behind wall","Low battery alert","Ideal for modern washrooms"]},

  { id:3,  series:"Automatic", model:"AUS-03E / AUS-03B", desc:"SURFACE MOUNT URINAL SENSOR WHITE",        image:"/urinalsensor/3.webp",  rating:4.6, reviews:543,  badge:"SURFACE",     badgeColor:"bg-green-500",
    specs:[{label:"Type",value:"Surface"},{label:"Color",value:"White"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-03","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS White","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Water Consumption":"1.5L per flush","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Surface mount for easy installation","White finish for clean look","Touchless operation","Adjustable flush settings","Battery powered"]},

  { id:4,  series:"Automatic", model:"AUS-04E / AUS-04B", desc:"SURFACE MOUNT URINAL SENSOR CHROME",       image:"/urinalsensor/4.webp",  rating:4.7, reviews:432,  badge:"CHROME",      badgeColor:"bg-purple-500",
    specs:[{label:"Type",value:"Surface"},{label:"Finish",value:"Chrome"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-04","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS Chrome Finish","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Chrome finish for premium look","Surface mount design","Touchless infrared sensor","Adjustable flush timing"]},

  { id:5,  series:"Automatic", model:"AUS-05E / AUS-05B", desc:"WALL MOUNT URINAL SENSOR BLACK FINISH",    image:"/urinalsensor/5.webp",  rating:4.8, reviews:321,  badge:"BLACK",       badgeColor:"bg-gray-800",
    specs:[{label:"Type",value:"Wall Mount"},{label:"Finish",value:"Black"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-05","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS Matte Black","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Matte black finish","Modern appearance","Touchless operation","Easy installation"]},

  { id:6,  series:"Automatic", model:"AUS-06E / AUS-06B", desc:"DUAL FLUSH URINAL SENSOR",                 image:"/urinalsensor/6.webp",  rating:4.9, reviews:234,  badge:"DUAL FLUSH",  badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Dual Flush"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-06","Power Source":"DC 6V (4xAA)","Flush Type":"Dual Mode Infrared","Sensor Range":"5-20 cm","Material":"ABS Chrome","IP Rating":"IP67","Battery Life":"1.5 Years","Flush Time":"3-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Dual flush technology","Water saving mode","Touchless operation","Advanced sensor"]},

  { id:7,  series:"Automatic", model:"AUS-07E / AUS-07B", desc:"URINAL SENSOR WITH MANUAL OVERRIDE",       image:"/urinalsensor/7.webp",  rating:4.7, reviews:187,  badge:"OVERRIDE",    badgeColor:"bg-orange-500",
    specs:[{label:"Type",value:"Wall Mount"},{label:"Feature",value:"Manual"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-07","Power Source":"DC 6V (4xAA)","Flush Type":"Auto + Manual","Sensor Range":"5-15 cm","Material":"ABS SS Trim","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Manual override button","Touchless operation","Emergency flush option","Reliable performance"]},

  { id:8,  series:"Automatic", model:"AUS-08E / AUS-08B", desc:"URINAL SENSOR WITH LED DISPLAY",           image:"/urinalsensor/8.webp",  rating:4.8, reviews:145,  badge:"LED",         badgeColor:"bg-purple-500",
    specs:[{label:"Type",value:"Wall Mount"},{label:"Display",value:"LED"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-08","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS Chrome","IP Rating":"IP65","LED Display":"Status Indicator","Flush Time":"5-20 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["LED status display","Battery level indicator","Touchless operation","Easy monitoring"]},

  // Premium (9-16)
  { id:9,  series:"Premium", model:"AUS-P9E / AUS-P9B",   desc:"PREMIUM URINAL SENSOR WITH LED INDICATOR", image:"/urinalsensor/9.webp",  rating:4.9, reviews:345,  badge:"PREMIUM",     badgeColor:"bg-purple-500",
    specs:[{label:"Feature",value:"LED"},{label:"Power",value:"Battery/AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-P9","Power Source":"DC 6V (4xAA) / AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm adjustable","Material":"ABS with Chrome Trim","IP Rating":"IP67","Battery Life":"1.5 Years","Flush Time":"3-30 sec adjustable","LED Indicator":"Operation Status","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["LED indicator shows operation status","Premium chrome trim design","Extended sensor range","Water saving technology","Vandal-resistant construction","Ideal for premium facilities"]},

  { id:10, series:"Premium", model:"AUS-P10E / AUS-P10B", desc:"PREMIUM URINAL SENSOR BRUSHED NICKEL",     image:"/urinalsensor/10.webp", rating:4.8, reviews:234,  badge:"PREMIUM",     badgeColor:"bg-purple-500",
    specs:[{label:"Finish",value:"Brushed"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-P10","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Brushed Nickel Finish","IP Rating":"IP67","Battery Life":"1.5 Years","Flush Time":"3-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Elegant brushed nickel finish","Premium quality construction","Touchless operation","Adjustable flush settings"]},

  { id:11, series:"Premium", model:"AUS-P11E / AUS-P11B", desc:"PREMIUM URINAL SENSOR MATTE BLACK",        image:"/urinalsensor/11.webp", rating:4.9, reviews:187,  badge:"BLACK",       badgeColor:"bg-gray-800",
    specs:[{label:"Finish",value:"Black"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-P11","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Matte Black Finish","IP Rating":"IP67","Battery Life":"1.5 Years","Flush Time":"3-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Modern matte black finish","Premium design for contemporary spaces","Touchless infrared sensor","Adjustable flush timing"]},

  { id:12, series:"Premium", model:"AUS-P12E / AUS-P12B", desc:"PREMIUM URINAL SENSOR ROSE GOLD",          image:"/urinalsensor/12.webp", rating:4.8, reviews:156,  badge:"ROSE GOLD",   badgeColor:"bg-pink-500",
    specs:[{label:"Finish",value:"Rose Gold"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-P12","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Rose Gold Finish","IP Rating":"IP67","Battery Life":"1.5 Years","Flush Time":"3-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Luxury rose gold finish","Premium quality construction","Touchless operation","Ideal for luxury washrooms"]},

  { id:13, series:"Premium", model:"AUS-P13E / AUS-P13B", desc:"PREMIUM URINAL SENSOR SATIN GOLD",         image:"/urinalsensor/13.webp", rating:4.9, reviews:123,  badge:"SATIN GOLD",  badgeColor:"bg-amber-600",
    specs:[{label:"Finish",value:"Satin Gold"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-P13","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Satin Gold Finish","IP Rating":"IP67","Flush Time":"3-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Elegant satin gold finish","Hardwired installation","Premium quality","Luxury appearance"]},

  { id:14, series:"Premium", model:"AUS-P14E / AUS-P14B", desc:"PREMIUM URINAL SENSOR COPPER FINISH",      image:"/urinalsensor/14.webp", rating:4.7, reviews:98,   badge:"COPPER",      badgeColor:"bg-orange-600",
    specs:[{label:"Finish",value:"Copper"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-P14","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Copper Finish","IP Rating":"IP67","Battery Life":"1.5 Years","Flush Time":"3-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Unique copper finish","Warm metallic tone","Touchless operation","Premium quality"]},

  { id:15, series:"Premium", model:"AUS-P15E / AUS-P15B", desc:"PREMIUM URINAL SENSOR TITANIUM",           image:"/urinalsensor/15.webp", rating:4.9, reviews:87,   badge:"TITANIUM",    badgeColor:"bg-gray-500",
    specs:[{label:"Finish",value:"Titanium"},{label:"Power",value:"AC"},{label:"Warranty",value:"7 Years"}],
    fullSpecs:{"Model Number":"AUS-P15","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-25 cm","Material":"Titanium Finish","IP Rating":"IP68","Flush Time":"2-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"7 Years"},
    features:["Premium titanium finish","Extended 7 year warranty","Advanced sensor technology","Commercial grade"]},

  { id:16, series:"Premium", model:"AUS-P16E / AUS-P16B", desc:"PREMIUM URINAL SENSOR PLATINUM",           image:"/urinalsensor/16.webp", rating:5.0, reviews:56,   badge:"PLATINUM",    badgeColor:"bg-gray-400",
    specs:[{label:"Finish",value:"Platinum"},{label:"Power",value:"AC"},{label:"Warranty",value:"7 Years"}],
    fullSpecs:{"Model Number":"AUS-P16","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-25 cm","Material":"Platinum Finish","IP Rating":"IP68","Flush Time":"2-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"7 Years"},
    features:["Exclusive platinum finish","Ultra-premium quality","Extended warranty","Limited edition"]},

  // Battery Operated (17-24)
  { id:17, series:"Battery Operated", model:"AUS-B17E / AUS-B17B", desc:"BATTERY URINAL SENSOR WHITE FINISH",   image:"/urinalsensor/17.webp", rating:4.5, reviews:432, badge:"BATTERY",   badgeColor:"bg-green-500",
    specs:[{label:"Power",value:"Battery"},{label:"Color",value:"White"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Model Number":"AUS-B17","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS White","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"2 Years"},
    features:["Battery operated - no wiring needed","Easy installation anywhere","Touchless infrared sensor","Adjustable flush timing","Perfect for retrofits"]},

  { id:18, series:"Battery Operated", model:"AUS-B18E / AUS-B18B", desc:"BATTERY URINAL SENSOR SS FINISH",      image:"/urinalsensor/18.webp", rating:4.6, reviews:321, badge:"BATTERY",   badgeColor:"bg-green-500",
    specs:[{label:"Power",value:"Battery"},{label:"Finish",value:"SS"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Model Number":"AUS-B18","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"SS Finish","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"2 Years"},
    features:["Battery operated with SS finish","No wiring required","Touchless operation","Easy to install"]},

  { id:19, series:"Battery Operated", model:"AUS-B19E / AUS-B19B", desc:"BATTERY URINAL SENSOR COMPACT DESIGN",  image:"/urinalsensor/19.webp", rating:4.4, reviews:234, badge:"COMPACT",   badgeColor:"bg-blue-500",
    specs:[{label:"Power",value:"Battery"},{label:"Size",value:"Compact"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Model Number":"AUS-B19","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS White","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"100 x 70 x 70 mm","Connection":"1 inch BSP","Warranty":"2 Years"},
    features:["Compact design for tight spaces","Battery operated","Touchless sensor","Easy installation"]},

  { id:20, series:"Battery Operated", model:"AUS-B20E / AUS-B20B", desc:"BATTERY URINAL SENSOR LONG LIFE",       image:"/urinalsensor/20.webp", rating:4.7, reviews:187, badge:"LONG LIFE", badgeColor:"bg-green-600",
    specs:[{label:"Power",value:"Battery"},{label:"Battery",value:"2 Years"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-B20","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Battery Life":"2 Years","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Extended battery life","2 years operation","Touchless sensor","Low maintenance"]},

  { id:21, series:"Battery Operated", model:"AUS-B21E / AUS-B21B", desc:"BATTERY URINAL SENSOR WITH INDICATOR",  image:"/urinalsensor/21.webp", rating:4.6, reviews:156, badge:"INDICATOR", badgeColor:"bg-blue-500",
    specs:[{label:"Power",value:"Battery"},{label:"Feature",value:"LED"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-B21","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS Chrome","IP Rating":"IP65","Battery Life":"1.5 Years","LED Indicator":"Yes","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Battery level indicator","Chrome finish","Touchless operation","Easy monitoring"]},

  { id:22, series:"Battery Operated", model:"AUS-B22E / AUS-B22B", desc:"BATTERY URINAL SENSOR WATERPROOF",      image:"/urinalsensor/22.webp", rating:4.8, reviews:134, badge:"IP68",      badgeColor:"bg-blue-500",
    specs:[{label:"Power",value:"Battery"},{label:"Rating",value:"IP68"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-B22","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP68","Battery Life":"1.5 Years","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["IP68 waterproof","Battery operated","Wet area suitable","Durable construction"]},

  { id:23, series:"Battery Operated", model:"AUS-B23E / AUS-B23B", desc:"BATTERY URINAL SENSOR ECONOMY",         image:"/urinalsensor/23.webp", rating:4.3, reviews:234, badge:"ECONOMY",   badgeColor:"bg-gray-500",
    specs:[{label:"Power",value:"Battery"},{label:"Type",value:"Economy"},{label:"Warranty",value:"2 Years"}],
    fullSpecs:{"Model Number":"AUS-B23","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-12 cm","Material":"ABS White","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-15 sec adjustable","Dimensions":"110 x 70 x 70 mm","Connection":"1 inch BSP","Warranty":"2 Years"},
    features:["Budget friendly option","Battery operated","Touchless operation","Basic features"]},

  { id:24, series:"Battery Operated", model:"AUS-B24E / AUS-B24B", desc:"BATTERY URINAL SENSOR DELUXE",          image:"/urinalsensor/24.webp", rating:4.7, reviews:98,  badge:"DELUXE",    badgeColor:"bg-purple-500",
    specs:[{label:"Power",value:"Battery"},{label:"Type",value:"Deluxe"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-B24","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"ABS Chrome","IP Rating":"IP67","Battery Life":"2 Years","Flush Time":"3-25 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Deluxe model","Extended battery life","Chrome finish","Advanced features"]},

  // Hardwired (25-32)
  { id:25, series:"Hardwired", model:"AUS-H25E / AUS-H25B", desc:"HARDWIRED URINAL SENSOR STANDARD",  image:"/urinalsensor/25.webp", rating:4.7, reviews:187, badge:"HARDWIRED", badgeColor:"bg-red-500",
    specs:[{label:"Power",value:"AC"},{label:"Type",value:"Standard"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H25","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Hardwired for continuous operation","No battery replacement needed","Ideal for 24/7 commercial use","Touchless infrared sensor","Adjustable flush timing"]},

  { id:26, series:"Hardwired", model:"AUS-H26E / AUS-H26B", desc:"HARDWIRED URINAL SENSOR SS FINISH",  image:"/urinalsensor/26.webp", rating:4.8, reviews:156, badge:"HARDWIRED", badgeColor:"bg-red-500",
    specs:[{label:"Power",value:"AC"},{label:"Finish",value:"SS"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H26","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"SS Finish","IP Rating":"IP65","Flush Time":"5-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Hardwired with SS finish","Commercial grade","Touchless operation","Durable construction"]},

  { id:27, series:"Hardwired", model:"AUS-H27E / AUS-H27B", desc:"HARDWIRED URINAL SENSOR PREMIUM",   image:"/urinalsensor/27.webp", rating:4.9, reviews:123, badge:"PREMIUM",   badgeColor:"bg-purple-500",
    specs:[{label:"Power",value:"AC"},{label:"Type",value:"Premium"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H27","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Chrome","IP Rating":"IP67","Flush Time":"3-25 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Premium hardwired model","Chrome finish","Advanced sensor","Commercial use"]},

  { id:28, series:"Hardwired", model:"AUS-H28E / AUS-H28B", desc:"HARDWIRED URINAL SENSOR WITH TIMER", image:"/urinalsensor/28.webp", rating:4.8, reviews:98,  badge:"TIMER",     badgeColor:"bg-blue-500",
    specs:[{label:"Power",value:"AC"},{label:"Feature",value:"Timer"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H28","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Flush Time":"Programmable","Timer Function":"Yes","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Programmable timer","Hardwired installation","Customizable flush cycles","Water saving"]},

  { id:29, series:"Hardwired", model:"AUS-H29E / AUS-H29B", desc:"HARDWIRED URINAL SENSOR INDUSTRIAL",  image:"/urinalsensor/29.webp", rating:4.9, reviews:87,  badge:"INDUSTRIAL", badgeColor:"bg-red-600",
    specs:[{label:"Power",value:"AC"},{label:"Grade",value:"Industrial"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H29","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-25 cm","Material":"Heavy Duty ABS","IP Rating":"IP68","Flush Time":"5-30 sec adjustable","Impact Rating":"IK10","Dimensions":"140 x 100 x 100 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Industrial grade","Vandal resistant","Heavy duty construction","High traffic areas"]},

  { id:30, series:"Hardwired", model:"AUS-H30E / AUS-H30B", desc:"HARDWIRED URINAL SENSOR WITH OVERRIDE", image:"/urinalsensor/30.webp", rating:4.7, reviews:76, badge:"OVERRIDE",  badgeColor:"bg-orange-500",
    specs:[{label:"Power",value:"AC"},{label:"Feature",value:"Manual"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H30","Power Source":"AC 220V","Flush Type":"Auto + Manual","Sensor Range":"5-15 cm","Material":"ABS Chrome","IP Rating":"IP65","Flush Time":"5-20 sec adjustable","Manual Override":"Yes","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Manual override button","Hardwired operation","Emergency flush option","Commercial use"]},

  { id:31, series:"Hardwired", model:"AUS-H31E / AUS-H31B", desc:"HARDWIRED URINAL SENSOR MULTI-FLUSH",   image:"/urinalsensor/31.webp", rating:4.8, reviews:65, badge:"MULTI",     badgeColor:"bg-green-500",
    specs:[{label:"Power",value:"AC"},{label:"Mode",value:"Multi"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H31","Power Source":"AC 220V","Flush Type":"Multi-mode Infrared","Sensor Range":"5-20 cm","Material":"ABS","IP Rating":"IP65","Flush Modes":"3 Programs","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Multiple flush modes","Programmable settings","Water saving options","Commercial grade"]},

  { id:32, series:"Hardwired", model:"AUS-H32E / AUS-H32B", desc:"HARDWIRED URINAL SENSOR WITH DISPLAY",  image:"/urinalsensor/32.webp", rating:4.9, reviews:54, badge:"DISPLAY",   badgeColor:"bg-purple-500",
    specs:[{label:"Power",value:"AC"},{label:"Display",value:"LCD"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-H32","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Chrome","IP Rating":"IP65","Display":"LCD Screen","Flush Time":"Programmable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["LCD display","Real-time monitoring","Hardwired operation","Advanced features"]},

  // Industrial (33-40)
  { id:33, series:"Industrial", model:"AUS-I33E / AUS-I33B", desc:"INDUSTRIAL URINAL SENSOR HEAVY DUTY",    image:"/urinalsensor/33.webp", rating:4.9, reviews:234, badge:"INDUSTRIAL",  badgeColor:"bg-red-600",
    specs:[{label:"Grade",value:"Industrial"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I33","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-30 cm","Material":"Heavy Duty Metal","IP Rating":"IP68","Impact Rating":"IK10","Flush Time":"5-40 sec adjustable","Dimensions":"150 x 110 x 110 mm","Connection":"1.5 inch BSP","Warranty":"5 Years"},
    features:["Industrial heavy duty","Vandal proof construction","High traffic areas","Extended sensor range"]},

  { id:34, series:"Industrial", model:"AUS-I34E / AUS-I34B", desc:"INDUSTRIAL URINAL SENSOR STADIUM GRADE", image:"/urinalsensor/34.webp", rating:4.8, reviews:187, badge:"STADIUM",     badgeColor:"bg-red-600",
    specs:[{label:"Grade",value:"Stadium"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I34","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-30 cm","Material":"SS316","IP Rating":"IP68","Impact Rating":"IK10","Flush Time":"5-40 sec adjustable","Dimensions":"150 x 110 x 110 mm","Connection":"1.5 inch BSP","Warranty":"5 Years"},
    features:["Stadium grade","SS316 construction","Maximum durability","High traffic use"]},

  { id:35, series:"Industrial", model:"AUS-I35E / AUS-I35B", desc:"INDUSTRIAL URINAL SENSOR AIRPORT GRADE", image:"/urinalsensor/35.webp", rating:4.9, reviews:156, badge:"AIRPORT",     badgeColor:"bg-red-600",
    specs:[{label:"Grade",value:"Airport"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I35","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-30 cm","Material":"SS316L","IP Rating":"IP69K","Impact Rating":"IK10","Flush Time":"5-40 sec adjustable","Dimensions":"150 x 110 x 110 mm","Connection":"1.5 inch BSP","Warranty":"5 Years"},
    features:["Airport grade","Highest durability","IP69K rating","24/7 operation"]},

  { id:36, series:"Industrial", model:"AUS-I36E / AUS-I36B", desc:"INDUSTRIAL URINAL SENSOR FACTORY GRADE", image:"/urinalsensor/36.webp", rating:4.7, reviews:134, badge:"FACTORY",     badgeColor:"bg-red-500",
    specs:[{label:"Grade",value:"Factory"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I36","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-25 cm","Material":"Heavy Duty ABS","IP Rating":"IP67","Flush Time":"5-35 sec adjustable","Dimensions":"140 x 100 x 100 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Factory grade","Industrial environment","Durable construction","Reliable operation"]},

  { id:37, series:"Industrial", model:"AUS-I37E / AUS-I37B", desc:"INDUSTRIAL URINAL SENSOR WAREHOUSE",     image:"/urinalsensor/37.webp", rating:4.6, reviews:98,  badge:"WAREHOUSE",   badgeColor:"bg-blue-500",
    specs:[{label:"Grade",value:"Warehouse"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I37","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"ABS Heavy Duty","IP Rating":"IP65","Flush Time":"5-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Warehouse grade","Cost effective","Durable","Easy maintenance"]},

  { id:38, series:"Industrial", model:"AUS-I38E / AUS-I38B", desc:"INDUSTRIAL URINAL SENSOR CONSTRUCTION",  image:"/urinalsensor/38.webp", rating:4.8, reviews:87,  badge:"CONSTRUCTION",badgeColor:"bg-orange-500",
    specs:[{label:"Grade",value:"Construction"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I38","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Rugged ABS","IP Rating":"IP65","Flush Time":"5-30 sec adjustable","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Construction site grade","Rugged design","Dust resistant","Temporary/perm installation"]},

  { id:39, series:"Industrial", model:"AUS-I39E / AUS-I39B", desc:"INDUSTRIAL URINAL SENSOR MINING GRADE",  image:"/urinalsensor/39.webp", rating:4.9, reviews:56,  badge:"MINING",      badgeColor:"bg-red-800",
    specs:[{label:"Grade",value:"Mining"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I39","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-25 cm","Material":"SS316","IP Rating":"IP69K","Flush Time":"5-40 sec adjustable","Dimensions":"150 x 110 x 110 mm","Connection":"1.5 inch BSP","Warranty":"5 Years"},
    features:["Mining grade","Extreme durability","Harsh environment","Heavy duty"]},

  { id:40, series:"Industrial", model:"AUS-I40E / AUS-I40B", desc:"INDUSTRIAL URINAL SENSOR MARINE GRADE",  image:"/urinalsensor/40.webp", rating:4.8, reviews:45,  badge:"MARINE",      badgeColor:"bg-blue-500",
    specs:[{label:"Grade",value:"Marine"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-I40","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"SS316L","IP Rating":"IP68","Corrosion Resistant":"Yes","Dimensions":"140 x 100 x 100 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Marine grade","Corrosion resistant","Salt water resistant","Ships and ports"]},

  // Concealed (41-48)
  { id:41, series:"Concealed", model:"AUS-C41E / AUS-C41B", desc:"CONCEALED URINAL SENSOR STANDARD",      image:"/urinalsensor/41.webp", rating:4.7, reviews:187, badge:"CONCEALED", badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Power",value:"Battery"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C41","Power Source":"DC 6V (4xAA)","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Battery Life":"1 Year","Flush Time":"5-20 sec adjustable","Dimensions":"100 x 60 x 60 mm (sensor)","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Fully concealed installation","Clean aesthetic look","Touchless operation","Battery powered"]},

  { id:42, series:"Concealed", model:"AUS-C42E / AUS-C42B", desc:"CONCEALED URINAL SENSOR HARDWIRED",     image:"/urinalsensor/42.webp", rating:4.8, reviews:156, badge:"CONCEALED", badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Power",value:"AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C42","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Flush Time":"5-20 sec adjustable","Dimensions":"100 x 60 x 60 mm (sensor)","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Concealed hardwired","No visible parts","Continuous operation","Modern design"]},

  { id:43, series:"Concealed", model:"AUS-C43E / AUS-C43B", desc:"CONCEALED URINAL SENSOR PREMIUM",       image:"/urinalsensor/43.webp", rating:4.9, reviews:123, badge:"PREMIUM",   badgeColor:"bg-purple-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Power",value:"Battery/AC"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C43","Power Source":"DC 6V / AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Metal","IP Rating":"IP67","Flush Time":"3-25 sec adjustable","Dimensions":"90 x 50 x 50 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Premium concealed","Dual power option","Compact design","High quality"]},

  { id:44, series:"Concealed", model:"AUS-C44E / AUS-C44B", desc:"CONCEALED URINAL SENSOR ULTRA SLIM",    image:"/urinalsensor/44.webp", rating:4.8, reviews:98,  badge:"SLIM",      badgeColor:"bg-green-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Size",value:"Ultra Slim"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C44","Power Source":"DC 6V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"ABS","IP Rating":"IP65","Battery Life":"1.5 Years","Dimensions":"70 x 40 x 40 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Ultra slim design","Minimal visible parts","Easy concealment","Battery operated"]},

  { id:45, series:"Concealed", model:"AUS-C45E / AUS-C45B", desc:"CONCEALED URINAL SENSOR LONG RANGE",    image:"/urinalsensor/45.webp", rating:4.7, reviews:87,  badge:"LONG RANGE",badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Range",value:"25 cm"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C45","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-25 cm","Material":"ABS","IP Rating":"IP65","Flush Time":"5-30 sec adjustable","Dimensions":"100 x 60 x 60 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Extended sensor range","Concealed installation","Hardwired","Versatile placement"]},

  { id:46, series:"Concealed", model:"AUS-C46E / AUS-C46B", desc:"CONCEALED URINAL SENSOR DUAL FLUSH",    image:"/urinalsensor/46.webp", rating:4.8, reviews:76,  badge:"DUAL",      badgeColor:"bg-green-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Mode",value:"Dual"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C46","Power Source":"DC 6V","Flush Type":"Dual Mode Infrared","Sensor Range":"5-20 cm","Material":"ABS","IP Rating":"IP65","Battery Life":"1.5 Years","Flush Modes":"2 Programs","Dimensions":"100 x 60 x 60 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Dual flush concealed","Water saving","Battery operated","Programmable"]},

  { id:47, series:"Concealed", model:"AUS-C47E / AUS-C47B", desc:"CONCEALED URINAL SENSOR WITH TIMER",    image:"/urinalsensor/47.webp", rating:4.9, reviews:65,  badge:"TIMER",     badgeColor:"bg-orange-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Feature",value:"Timer"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-C47","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"ABS","IP Rating":"IP65","Timer Function":"Programmable","Dimensions":"100 x 60 x 60 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Programmable timer","Concealed installation","Hardwired","Custom cycles"]},

  { id:48, series:"Concealed", model:"AUS-C48E / AUS-C48B", desc:"CONCEALED URINAL SENSOR METAL BODY",    image:"/urinalsensor/48.webp", rating:4.9, reviews:54,  badge:"METAL",     badgeColor:"bg-gray-500",
    specs:[{label:"Type",value:"Concealed"},{label:"Material",value:"Metal"},{label:"Warranty",value:"7 Years"}],
    fullSpecs:{"Model Number":"AUS-C48","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"SS304","IP Rating":"IP67","Flush Time":"3-25 sec adjustable","Dimensions":"90 x 50 x 50 mm","Connection":"1 inch BSP","Warranty":"7 Years"},
    features:["Metal body construction","Premium concealed","Extended warranty","Maximum durability"]},

  // Smart (49-52)
  { id:49, series:"Smart", model:"AUS-S49E / AUS-S49B", desc:"SMART URINAL SENSOR WITH APP CONTROL",      image:"/urinalsensor/49.webp", rating:4.9, reviews:87, badge:"SMART",      badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Smart"},{label:"Control",value:"App"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-S49","Power Source":"AC 220V","Flush Type":"Smart Infrared","Sensor Range":"5-25 cm","Material":"ABS Chrome","IP Rating":"IP67","Connectivity":"Bluetooth/WiFi","App Control":"Yes","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Smartphone app control","Usage statistics","Remote programming","Water consumption tracking"]},

  { id:50, series:"Smart", model:"AUS-S50E / AUS-S50B", desc:"SMART URINAL SENSOR WITH ANALYTICS",        image:"/urinalsensor/50.webp", rating:4.8, reviews:65, badge:"ANALYTICS",  badgeColor:"bg-purple-500",
    specs:[{label:"Type",value:"Smart"},{label:"Feature",value:"Analytics"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-S50","Power Source":"AC 220V","Flush Type":"Smart Infrared","Sensor Range":"5-25 cm","Material":"SS Finish","IP Rating":"IP67","Analytics":"Cloud Based","Reports":"Yes","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Usage analytics","Cloud reporting","Maintenance alerts","Data tracking"]},

  { id:51, series:"Smart", model:"AUS-S51E / AUS-S51B", desc:"SMART URINAL SENSOR WITH BATTERY SAVER",    image:"/urinalsensor/51.webp", rating:4.7, reviews:54, badge:"ECO",        badgeColor:"bg-green-500",
    specs:[{label:"Type",value:"Smart"},{label:"Feature",value:"Eco"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-S51","Power Source":"DC 6V","Flush Type":"Smart Infrared","Sensor Range":"5-20 cm","Material":"ABS","IP Rating":"IP65","Battery Life":"3 Years","Eco Mode":"Yes","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Ultra low power","3 year battery life","Eco friendly","Smart technology"]},

  { id:52, series:"Smart", model:"AUS-S52E / AUS-S52B", desc:"SMART URINAL SENSOR WITH SELF CLEAN",       image:"/urinalsensor/52.webp", rating:4.9, reviews:43, badge:"SELF CLEAN", badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Smart"},{label:"Feature",value:"Self Clean"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-S52","Power Source":"AC 220V","Flush Type":"Smart Infrared","Sensor Range":"5-25 cm","Material":"SS304","IP Rating":"IP68","Self Cleaning":"UV-C","Dimensions":"140 x 100 x 100 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Self cleaning technology","UV-C sanitization","Smart controls","Hygiene focused"]},

  // Healthcare (53-56)
  { id:53, series:"Healthcare", model:"AUS-HC53E / AUS-HC53B", desc:"HEALTHCARE URINAL SENSOR ANTIMICROBIAL", image:"/urinalsensor/53.webp", rating:4.9, reviews:76, badge:"HEALTHCARE", badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Healthcare"},{label:"Feature",value:"Antimicrobial"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-HC53","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Antimicrobial ABS","IP Rating":"IP67","Flush Time":"3-25 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Antimicrobial surface","Healthcare grade","Infection control","Hospital approved"]},

  { id:54, series:"Healthcare", model:"AUS-HC54E / AUS-HC54B", desc:"HEALTHCARE URINAL SENSOR SURGICAL GRADE", image:"/urinalsensor/54.webp", rating:5.0, reviews:54, badge:"SURGICAL",   badgeColor:"bg-red-500",
    specs:[{label:"Type",value:"Healthcare"},{label:"Grade",value:"Surgical"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-HC54","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"SS316L","IP Rating":"IP68","Flush Time":"3-20 sec adjustable","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Surgical grade SS316L","Sterilizable","Operating room ready","Maximum hygiene"]},

  { id:55, series:"Healthcare", model:"AUS-HC55E / AUS-HC55B", desc:"HEALTHCARE URINAL SENSOR WITH UV-C",     image:"/urinalsensor/55.webp", rating:4.9, reviews:43, badge:"UV-C",       badgeColor:"bg-purple-500",
    specs:[{label:"Type",value:"Healthcare"},{label:"Feature",value:"UV-C"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-HC55","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"ABS","IP Rating":"IP65","UV-C Sanitization":"Yes","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["UV-C sanitization","Healthcare grade","Touchless operation","Enhanced hygiene"]},

  { id:56, series:"Healthcare", model:"AUS-HC56E / AUS-HC56B", desc:"HEALTHCARE URINAL SENSOR HEPA FILTER",   image:"/urinalsensor/56.webp", rating:4.8, reviews:32, badge:"HEPA",       badgeColor:"bg-green-500",
    specs:[{label:"Type",value:"Healthcare"},{label:"Filter",value:"HEPA"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-HC56","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"ABS","IP Rating":"IP65","Air Filtration":"HEPA H13","Dimensions":"130 x 90 x 90 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["HEPA filtered air","Healthcare environment","Clean air release","Infection control"]},

  // Specialty (57-60)
  { id:57, series:"Specialty", model:"AUS-SP57E / AUS-SP57B", desc:"SPECIALTY URINAL SENSOR HIGH TEMP",          image:"/urinalsensor/57.webp", rating:4.7, reviews:43, badge:"HIGH TEMP",  badgeColor:"bg-red-500",
    specs:[{label:"Type",value:"Specialty"},{label:"Temp",value:"90°C"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-SP57","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"High Temp ABS","Operating Temp":"-20°C to 90°C","IP Rating":"IP65","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["High temperature operation","Industrial kitchens","Sauna/spa applications","Heat resistant"]},

  { id:58, series:"Specialty", model:"AUS-SP58E / AUS-SP58B", desc:"SPECIALTY URINAL SENSOR LOW TEMP",           image:"/urinalsensor/58.webp", rating:4.6, reviews:32, badge:"LOW TEMP",   badgeColor:"bg-blue-500",
    specs:[{label:"Type",value:"Specialty"},{label:"Temp",value:"-30°C"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-SP58","Power Source":"DC 6V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"Cold Resistant ABS","Operating Temp":"-30°C to 50°C","IP Rating":"IP65","Battery Life":"1 Year","Dimensions":"120 x 80 x 80 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Low temperature operation","Cold climates","Outdoor installations","Freeze resistant"]},

  { id:59, series:"Specialty", model:"AUS-SP59E / AUS-SP59B", desc:"SPECIALTY URINAL SENSOR EXPLOSION PROOF",    image:"/urinalsensor/59.webp", rating:4.9, reviews:21, badge:"EX PROOF",   badgeColor:"bg-red-700",
    specs:[{label:"Type",value:"Specialty"},{label:"Rating",value:"Ex Proof"},{label:"Warranty",value:"3 Years"}],
    fullSpecs:{"Model Number":"AUS-SP59","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-15 cm","Material":"Special Alloy","Ex Rating":"Ex d IIB T4","IP Rating":"IP68","Dimensions":"150 x 110 x 110 mm","Connection":"1 inch BSP","Warranty":"3 Years"},
    features:["Explosion proof","Hazardous areas","Oil & gas industry","Chemical plants"]},

  { id:60, series:"Specialty", model:"AUS-SP60E / AUS-SP60B", desc:"SPECIALTY URINAL SENSOR CORROSION PROOF",    image:"/urinalsensor/60.webp", rating:4.8, reviews:18, badge:"CORROSION",  badgeColor:"bg-green-600",
    specs:[{label:"Type",value:"Specialty"},{label:"Resistance",value:"Corrosion"},{label:"Warranty",value:"5 Years"}],
    fullSpecs:{"Model Number":"AUS-SP60","Power Source":"AC 220V","Flush Type":"Automatic Infrared","Sensor Range":"5-20 cm","Material":"Hastelloy","Corrosion Resistance":"Excellent","IP Rating":"IP68","Dimensions":"140 x 100 x 100 mm","Connection":"1 inch BSP","Warranty":"5 Years"},
    features:["Corrosion proof","Chemical resistant","Marine applications","Aggressive environments"]},
];

const seed = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ DB connected');
    await sequelize.sync({ alter: false });
    console.log('✅ Models synced');

    const count = await UrinalSensorProduct.count();
    if (count > 0) {
      console.log(`✅ Already seeded (${count} products). Skipping.`);
      process.exit(0);
    }

    // Get urinal sensor subcategories
    const subcategories = await Category.findAll({
      where: { parentId: { [Op.ne]: null } }
    });

    // Find urinal sensors parent
    const urinalParent = await Category.findOne({ where: { slug: 'urinal-sensors' } });
    const urinalSubs = subcategories.filter(s => s.parentId === urinalParent.id);

    const seriesMap = {};
    urinalSubs.forEach(sub => { seriesMap[sub.name] = sub.id; });
    console.log('📦 Series → Category mapping:', seriesMap);

    const productsWithCategory = products.map((p, idx) => ({
      ...p,
      categoryId: seriesMap[p.series] || null,
      sortOrder: idx + 1
    }));

    await UrinalSensorProduct.bulkCreate(productsWithCategory);
    console.log(`✅ Seeded ${productsWithCategory.length} urinal sensor products!`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();