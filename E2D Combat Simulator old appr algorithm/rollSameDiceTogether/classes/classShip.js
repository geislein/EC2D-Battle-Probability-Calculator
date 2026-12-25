class ship {
    constructor(name, size, amount, ini, cmp, shi) {
        this.name = name; // Planta Interceptor, Oregon Cruiser, ...
        this.size = size; // Interceptor, Cruiser, ... for damage allocation
        this.amount = amount; // how many copies are participating in battle
        this.role = 'defender'; // important for initiative
        this.dice = []; // will be added
        this.initiative = ini;
        this.maxHullPoints = hull;
        this.computerBonus = cmp;
        this.shieldMalus = shi;
        this.damageTaken = 0;
        this.numberOfShipsDamaged = 0;
        this.possibleHits = 0;
        this.canRetreat = false;
    }

    clone() {

    }

    addDice(dice, amount) {
        this.dice.push(dice);
        dice.ship = this;
    }
}