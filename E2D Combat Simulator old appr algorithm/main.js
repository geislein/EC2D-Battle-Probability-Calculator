// import classes
const { Battle } = require('./classes/classBattle.js');
const { Fleet } = require('./classes/classFleet.js');
const { Ship } = require('./classes/classShip.js');
const { ShipType } = require('./classes/classShipType.js');
const { Dice } = require('./classes/classDice.js');

// import functions
const { testCalcProb } = require('./functions/testCalcProb.js');
const { calcProb } = require('./functions/calcProb.js');

console.log("<main.js> 13:\tmain starting");
testCalcProb();