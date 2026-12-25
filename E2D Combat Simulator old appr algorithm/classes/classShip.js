// import classes
const { Dice } = require('./classDice.js');

class Ship {
    constructor(name, type) {
        this.name = name;
        this.type = type;
        this.damage = 0;
        this.isRetreating = false;
    }

    clone() {
        const newShip = new Ship(this.name, this.type);
        newShip.damage = this.damage;
        newShip.isRetreating = this.isRetreating;
        return newShip;
    }

    // returns the minimum number that has to be rolled by an attacker to hit this ship.
    minRoll(dice) {
        return Math.max(Math.min(6 - dice.ship.type.computerBonus + this.type.shieldMalus, 6), 2)
    }

    isDestroyed() {
        return this.damage > this.type.maxHullPoints;
    }
}

module.exports = { Ship };