// import classes
const { Battle } = require('./classBattle.js');
const { Fleet } = require('./classFleet.js');
const { Ship } = require('./classShip.js');
const { ShipType } = require('./classShipType.js');
const { Dice } = require('./classDice.js');
    
function battleSimulation(battle) {
    if(battle.attacker.ships.length === 0 || battle.defender.ships.lenth === 0) return battle;
    activeDice = turnOrder[0];
    nextBattle = battle.clone();
    return battleSimulation(nextBattle.processActiveDice());
}
