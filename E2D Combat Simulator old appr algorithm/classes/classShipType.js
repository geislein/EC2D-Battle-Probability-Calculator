// import classes
const { Dice } = require('./classDice.js');


class ShipType {
    constructor(name, ini, hull, com, shi) {
        this.name = name;
        this.dice = [];
        this.initiative = ini;
        this.maxHullPoints = hull;
        this.computerBonus = com;
        this.shieldMalus = shi;
    }

    addDice(dmg, weaponType, ammount) {
        for (let i = 0; i < ammount; i++) {
            this.dice.push(new Dice('class', dmg, weaponType));
        }
    }
}

module.exports = { ShipType };