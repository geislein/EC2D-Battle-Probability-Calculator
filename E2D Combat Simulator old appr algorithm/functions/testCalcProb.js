// import classes
const { Battle } = require('../classes/classBattle.js');
const { Fleet } = require('../classes/classFleet.js');
const { Ship } = require('../classes/classShip.js');
const { ShipType } = require('../classes/classShipType.js');
const { Dice } = require('../classes/classDice.js');

// import functions
const { calcProb } = require('./calcProb.js');

function testCalcProb() {
    
    // everything is created manually to test the calcProb function
    // 1 fleet per civilisation
    orionHegemony = new Fleet(false);
    planta = new Fleet(false);
    mechanema = new Fleet(false);
    neutral = new Fleet(false);

    // types of cannon dice
    yellowCannon = new Dice('class', 1, 'cannon');
    orangeCannon = new Dice('class', 2, 'cannon');
    blueCannon = new Dice('class', 3, 'cannon');
    redCannon = new Dice('class', 4, 'cannon');
    
    // types of rocket dice
    yellowRocket = new Dice('class', 1, 'rocket');
    orangeRocket = new Dice('class', 2, 'rocket');
    blueRocket = new Dice('class', 3, 'rocket');
    redRocket = new Dice('class', 4, 'rocket');

    // ship types orion
    orionCruiser = new ShipType('Orion Hegemony Cruiser 1', 3, 1, 1, 1);
    orionCruiser.addDice(1, 'cannon', 1)

    // ship types planta
    plantaInterceptor = new ShipType('Planta Interceptor', 1, 0, 0, 0);
    plantaInterceptor.dice.push(yellowCannon.clone())

    // ship types mechanema
    mechanemaInterceptor = new ShipType('Mechanema Interceptor', 5, 0, 0, 0);
    for(let i = 0; i < 6; i++) mechanemaInterceptor.dice.push(yellowRocket.clone());

    mechanemaCruiser = new ShipType('Mechanema Cruiser', 4, 0, 4, 0);
    for(let i = 0; i < 6; i++) mechanemaCruiser.dice.push(yellowRocket.clone());
    
    // ship types neutral
    interGalacticBattleStation = new ShipType('Intergalactic Battle Station', 2, 3, 2, );
    for(let i = 0; i < 4; i++) interGalacticBattleStation.dice.push(yellowRocket.clone());
    interGalacticBattleStation.dice.push(redCannon.clone());

    // build Orion Fleet
    orionHegemony.addShip(new Ship('Orion Cruiser 1', orionCruiser));

    // build Planta Fleet
    planta.addShip(new Ship('Planta Interceptor 1', plantaInterceptor));
    planta.addShip(new Ship('Planta Interceptor 2', plantaInterceptor));
    planta.addShip(new Ship('Planta Interceptor 3', plantaInterceptor));
    planta.addShip(new Ship('Planta Interceptor 4', plantaInterceptor));

    // build Mechanema Fleet
    for(let i = 0; i < 4; i++) {
        mechanema.addShip(new Ship(`Mechanema Interceptor ${i + 1}`, mechanemaInterceptor));
    } 
    for(let i = 0; i < 4; i++) mechanema.addShip(new Ship(`Mechanema Cruiser ${i + 1}`, mechanemaCruiser));

    // build neutral Fleet
    neutral.addShip(new Ship('Intergalactic Battle Station', interGalacticBattleStation));

    // initialize battle
    battle = new Battle(orionHegemony, planta);
    battle.initializeAndSortTurnOrder();
     console.log("Turn order: ", battle.turnOrder); //>>>DEBUG<<<
    // >>>DEBUG<<< console.log("Start Battle: ", battle); // >>>DEBUG<<<
    
    // calculate and log chances for attacker to win
    chanceAttackerWins = calcProb(battle);
    console.log("Winning Chances Attacker = ", 100 * chanceAttackerWins, "%");
}

module.exports = { testCalcProb };