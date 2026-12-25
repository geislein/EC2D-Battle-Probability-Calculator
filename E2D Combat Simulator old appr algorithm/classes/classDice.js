class Dice {
    constructor(ship, dmg, weaponType) {
        this.damage = dmg; // color, that sets dmg: yellow 1, orange 2, blue 3, red 4
        this.type = weaponType; // 'cannon' or 'rocket'
        this.ship = ship; // ship that the die belongs to, holds 'class', if it is used for blueprint
        this.targets = 'defender'; // is defender, if die is from attacker and vice versa, holds 'class', if it is used for blueprint
    }

    // checks wether there is a ship to be called or wether it holds 'class'
    clone() {
        let newDice = 0;
        if (this.ship && typeof this.ship.clone === 'function') {
            newDice = new Dice(this.ship.clone(), this.damage, this.type);
        }
        else {
            newDice = new Dice('class', this.damage, this.type);
        }
        newDice.type = this.type;
        newDice.targets = this.targets;
        return newDice;
    }

    canHitTarget(roll, target) {
        return roll >= Math.max( Math.min( 6 - this.ship.type.computerBonus + target.type.shieldMalus, 6), 2);
    }
}

module.exports = { Dice };