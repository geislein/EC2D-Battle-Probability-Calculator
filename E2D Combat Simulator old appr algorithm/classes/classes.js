class Battle {
    constructor(fleet1, fleet2) {
        this.attacker = fleet1;
        this.defender = fleet2;
        this.turnOrderRockets = []
        this.turnOrderCannons = []
        this.diceOrder = []
    }

    calulateTurnOrder() {
        // defenders get a bonus, so they have higher init than attackers when it would be equal otherwise.
        for (const ship of this.defender.ships) {
            turnOrderCannons.push(ship);
            if (ship.type.dice.some((dice) => dice.type === 'rocket')) turnOrderRockets.push(ship);
            ship.initiative += 0.5;
        }
        for (const ship of this.attacker.ships) {
            turnOrderCannons.push(ship);
        }   

        // sort vectors decending by initiative
        turnOrderCannons.sort((a,b) => b.type.initiative - a.type.initiative);
        turnOrderRockets.sort((a,b) => b.type.initiative - a.type.initiative);
    }

    nextCannon() {

    }
}

class Fleet {
    constructor(name, retreatPossible) {
        this.name = name; //attacker or defender
        this.ships = []; //when this vector is empty, the battle is lost
        this.retreatPossible = retreatPossible; //wether the option of retreat has to be checked every combat round
    }

    addShip(ship) {
    this.ships.push(ship);
    }

    removeDestroyedShips() {
        this.ships = this.ships.filter(ship => !ship.isDestroyed);
    }
}

class Ship {
    constructor(name, shipType, dmg) {
        this.name = name;

        // interceptor1, dreadnought2, battleStation4, ...
        this.type = shipType;

        // how much hull integrity is compromised from earlier combat rounds
        this.damage = dmg;

        // initiative is increased by 0.5 when defending
        this.initiative = this.type.initiative;
    }

    takeDamage(dice) {
        if( dice.roll + dice.ship.type.computerBonus - this.type.shieldMalus >= 6 || dice.roll === 6) {
            this.damage += dice.damage;
        }
    }

    isDestroyed() {
        if(this.damage > this.shipType.maxHullPoints) return true;
        else return false;
    }
}

class ShipType {
    constructor(name, ini, hull, com, shi) {
        this.name = name;
        this.dice = []; // vector that stores all the different dice, that are provided by weaponry
        this.initiative = ini; // sets the beginning turn order
        this.maxHullPoints = hull; // how many hits one ship can sustain until destruction 
        this.computerBonus = com; // own dice values from this ship are increased by this number
        this.shieldMalus = shi; // enemy dice values against this ship are reduced by this number
        }

        addDice(dice) {
            this.dice.push(dice);
        }
}

class Dice {
    constructor(dmg, roll, type) {
        
        // yellow, orange, blue or red dice
        this.damage = dmg;
        
        // what side shows up after rolling (1 for empty, 6 for star)
        this.roll = roll;

        // rocket or cannon dice
        this.type = type;
    }
}