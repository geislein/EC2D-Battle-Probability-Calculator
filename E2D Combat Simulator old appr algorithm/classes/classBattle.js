// import classes
const { ShipType } = require('./classShipType.js');
const { Ship } = require('./classShip.js');
const { act } = require('react');

class Battle {
    constructor(fleet1, fleet2) {
        this.attacker = fleet1;
        this.defender = fleet2;
        this.turnOrder = []; // array of dice that determines turn order
        this.depth = 0; // determines how far away the iteration is from first call
        this.probability = 1; // how likely it is to reach this current battle situation
    }

    // initialise the turnOrder array with dice of ships in fleets according to initiative
    initializeAndSortTurnOrder() {
        // combine all ships into arrays for rockets and cannons to sort them later
        let turnOrderRockets = [];
        let turnOrderCannons = [];

        // defenders get a bonus, so they have higher init than attackers when it would be equal.
        for (let ship of this.defender.ships) {
            for(let dice of ship.type.dice) dice.targets = 'attacker';
            turnOrderCannons.push(ship);
            if (ship.type.dice.some((dice) => dice.type === 'rocket')) turnOrderRockets.push(ship);
            ship.initiative += 0.5;
        }
        for (let ship of this.attacker.ships) {
            for(let dice of ship.type.dice) dice.targets = 'defender';
            turnOrderCannons.push(ship);
            if (ship.type.dice.some((dice) => dice.type === 'rocket')) turnOrderRockets.push(ship);
        }

        // sort arrays by initiative
        turnOrderCannons.sort((a,b) => b.type.initiative - a.type.initiative);
        turnOrderRockets.sort((a,b) => b.type.initiative - a.type.initiative);

        // fill turnOrder array with according dice
        for(let ship of turnOrderRockets) {
            for(let dice of ship.type.dice) {
                if(dice.type === 'rocket') {
                    this.turnOrder.push(dice.clone());
                    this.turnOrder.at(-1).ship = ship;
                }
            }
        }
        for(let ship of turnOrderCannons) {
            for(let dice of ship.type.dice) {
                if(dice.type === 'cannon') {
                    this.turnOrder.push(dice.clone());
                    this.turnOrder.at(-1).ship = ship;
                }
            }
        }
    }

    clone() {
        const newBattle = new Battle(this.attacker.clone(), this.defender.clone());

        // create a mapping from old to new ships
        let oldToNewShip = new Map();
    for (let i = 0; i < this.attacker.ships.length; i++) {
        oldToNewShip.set(this.attacker.ships[i], newBattle.attacker.ships[i]);
    }
    for (let i = 0; i < this.defender.ships.length; i++) {
        oldToNewShip.set(this.defender.ships[i], newBattle.defender.ships[i]);
        }

        // map the ship of dice of turn order to the new ships
        for(let dice of this.turnOrder) {
            let newDice = dice.clone();
            if(oldToNewShip.has(dice.ship)) { // the "if" query is probably not necessary
                newDice.ship = oldToNewShip.get(dice.ship);
            }
            newBattle.turnOrder.push(newDice);
        }

        newBattle.depth = this.depth;
        newBattle.probability = this.probability;
        return newBattle;
    }

    /* 
    1. Roll active dice
    if hit possible:
    {   2. chooseTarget(roll, possibleTargets) gets own function(s) and returns a ship
        -automa
        -focus interceptors
        -split damage evenly
        ...
        3. deal damage to chosen ship in enemy fleet
        4. remove if destroyed }
    5. shift or remove dice*/ 
    processActiveDice() {
        // get random roll and initialize, set active dice
        let roll = Math.floor(Math.random() * 6) + 1;
        let activeDice = this.turnOrder[0];
        
        // create target vector
        let possibleTargets = [];
        if(activeDice.targets === 'defender') {
            for(let ship in this.defender.ships) {
                if(ship.minRoll(activeDice) <= roll) possibleTargets.push(ship);
            }
        }
        if(activeDice.targets === 'attacker') {
            for(let ship in this.attacker.ships) {
                if(ship.minRoll(activeDice) <= roll) possibleTargets.push(ship);
            }
        }

        // steps 2.-4.
        if(possibleTargets.length > 0) {
            target = chooseTarget(damage, possibleTargets); // 2. choose target
            target.damage += activeDice.damage; // 3. damage chosen target
            this.removeDestroyed(); // 4. remove if destroyed
        }

        // 5. shift or remove dice
        if(activeDice.type = 'rocket') this.turnOrder.shift;
        if(activeDice.type = 'cannon') this.turnOrder.push(this.turnOrder.shift);

    }

    // removes destroyed ships and their dice from fleets an turn order.
    removeDestroyed() {
        
        // >>>DEBUG<<< console.log("<classBattle.js> 54:\tCalled removeDestroyed"); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Vector turnOrder (shifted) = ", this.turnOrder); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Defender ships = "); // >>>DEBUG<<<
        // >>>DEBUG<<< for(let ship of this.defender.ships) console.log(ship.name, " Damage = ", ship.damage, " is destroyed = ", ship.isDestroyed()); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Attacker ships = "); // >>>DEBUG<<<
        // >>>DEBUG<<< for(let ship of this.attacker.ships) console.log(ship.name, " Damage = ", ship.damage, " is destroyed = ", ship.isDestroyed()); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Ships of dice of turnOrder = "); // >>>DEBUG<<<       
        // >>>DEBUG<<< for(let dice of this.turnOrder) console.log(dice.ship.name, " Damage = ", dice.ship.damage, "is destroyed = ", dice.ship.isDestroyed()); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("turnOrder filtered ", this.turnOrder.filter(dice => !dice.ship.isDestroyed())); // >>>DEBUG<<<
       
        this.turnOrder = this.turnOrder.filter(dice => !dice.ship.isDestroyed());
        this.attacker.ships = this.attacker.ships.filter(ship => !ship.isDestroyed());
        this.defender.ships = this.defender.ships.filter(ship => !ship.isDestroyed());
        
        // console.log("Vector turnOrder (shifted, cleared) = ", this.turnOrder); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Defender ships (cleared): "); // >>>DEBUG<<<
        // >>>DEBUG<<< for(let ship of this.defender.ships) console.log(ship.name, " Damage = ", ship.damage); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Attacker ships (cleared): "); // >>>DEBUG<<<
        // >>>DEBUG<<< for(let ship of this.attacker.ships) console.log(ship.name, " Damage = ", ship.damage); // >>>DEBUG<<<
    }

    // remove the first dice, if rocket or queue it, if cannon
    nextDice() {
        // console.log("Call next Dice"); // >>>DEBUG<<<
        // console.log("Vector turnOrder = ", this.turnOrder); // >>>DEBUG<<<
        if (this.turnOrder[0].type === 'rocket') this.turnOrder.shift();
        if (this.turnOrder[0].type === 'cannon') this.turnOrder.push(this.turnOrder.shift());
        // console.log("Vector turnOrder = ", this.turnOrder); // >>>DEBUG<<<
    }
}

module.exports = { Battle };