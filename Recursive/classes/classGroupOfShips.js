const ShipType = require('./classShipType');
const Ship = require('./classShip');

class GroupOfShips {
    /* Ships of same type of a fleet will be put together into a group.
    They share variables, that store information about eg. missiles and retreat,
    since they act together in a battle round.
    Also consists of a vector for all ships in that group.
    These ships store information about damage and destruction,
    so everything, that is only relevant for the single ship. */
    constructor(shipType) {
        this.shipType = shipType; 
        // Planta Interceptor, Oregon Cruiser, etc.
        this.ships = [];
        this.role = `attacker`;

        this.possibleHits = [0, 0, 0, 0];
        // Stores the amount of dice of last roll,
        // that can damage ships of this group.
        // [y, o, b, r]

        this.missilesReady = true; 
        // Wether missiles are ready or not.
        // When there are no missiles in ship type,
        // value will initially still be true.
        // They will roll 0 dice.
            
        this.isRetreating = false;
        // Retreat will take place instead of rolling dice.
        // It needs one round to complete. 
        // Until then Ship can still be targeted by opposing ships.
        this.hasRetreated = false;
        // Retreated ships will no longer participate in battle.
        this.retreatedInRound = -1;
        // Value -1 states, that ship has not retreated.

        /*this.isFirst = false;
        // Used to count combat rounds.
        // New rounds start with the one ship group,
        // that holds true in this value.

        this.turnOrderCannon = -1;
        // Value that states, 
        // when it's this ships turn to fire cannons
        // Might be not the best way to implement this.
        // Value -1 states, 
        // that this ships turn order has yet to be calculated.
        this.turnOrderMissile = -1;*/
    }

    takeDamage(ship, damage, round) {
        if(ship.isDestroyed || this.hasRetreated) {
            console.warn(`Ship "${ship.name}" was already destroyed or has retreated and could no longer sustain damage in Round "${round}".`);
                return;
        }
        // Checks, wether ship is already destroyed or group has already retreated.

        ship.damageTaken += damage;
        if(ship.damageTaken > this.shipType.hulls) {
            ship.isDestroyed = true;
            ship.destroyedInRound = round;
            // console.log(`${ship.name} destroyed in round ${ship.destroyedInRound}.`);
            // debug
        }

        // this.sortShipsByDamage();
        // cannot be here, since it will be called in loops,
        // that iterate over the ships, so it would change
        // the order, while its beeing iterated.
    }

    sortShipsByDamage() {
        this.ships.sort((a, b) => b.damageTaken - a.damageTaken);
    }    

    getBestCombination(ship, overkill){
        // Finds and returns best combination of dice,
        // that destroys a given ship of this group.
        // Returns vector [0, 0, 0, 0],
        // if no destruction is possible.
        // overkill specifies the exact unavoidable overkill.
        // Combinations that contain redundant dice are ignored.
            
        // Takes a hull value and computes,
        // which combinations of dice are needed
        // to destroy a ship with these hulls. 
        
        if(overkill > 3) {
          throw new Error(`Invalid input in getBestCombination.`);
        }

        if (ship.isDestroyed) {
            return [0, 0, 0, 0];
        }

        if (!this.ships.includes(ship)) {
            throw new Error(`Invalid input in getBestCombination.`);
        }
    
        const combinations = [];
        // Vector that will contain the amount of dice needed.
        // Each element will consist of 4 integers. [ y | o | b | r ]
        // First is for the amount of yellow dice needed,
        // second for the amount of orange, etc.

        // Value that needs to be reached by dice for destruction.  
        const value = this.shipType.hulls + 1 - ship.damageTaken + overkill;
        if(value <= 0) {
            throw new Error(`Invalid input in getBestCombination.`);
        }
        // console.log(`Destruction value for ${this.shipType.size} = ${value}`);
        // debug

        for(let r = Math.floor(value / 4); r >= 0; r--) {
            if(overkill < 3) {
                for(let b = Math.floor(value / 3); b >= 0; b--) {
                    if(overkill < 2) {
                        for(let o = Math.floor(value / 2); o >= 0; o--) {
                            if(overkill < 1) {
                                for(let y = value; y >= 0; y--) {
                                    if(y * 1 + o * 2 + b * 3 + r * 4 === value) {
                                        combinations.push([ y, o, b, r]);
                                    }
                                }
                            }
                            else if(o * 2 + b * 3 + r * 4 === value) {
                                combinations.push([ 0, o, b, r]);
                            }
                        }
                    }
                    else if(b * 3 + r * 4 === value) {
                        combinations.push([ 0, 0, b, r]);
                    }
                }
            }
            else if(r * 4 === value) {
                combinations.push([ 0, 0, 0, r]);
            }
            
        }

        for(const combination of combinations) {
            if(combination[0] <= this.possibleHits[0]
                && combination[1] <= this.possibleHits[1]
                && combination[2] <= this.possibleHits[2]
                && combination[3] <= this.possibleHits[3]
            ) {
                return combination;
            }
        }
        return [0, 0, 0, 0];
    }

    clone() {
        const copy = new GroupOfShips(this.shipType);

        copy.role = this.role;
        copy.possibleHits = [...this.possibleHits];

        copy.missilesReady = this.missilesReady;

        copy.isRetreating = this.isRetreating;
        copy.hasRetreated = this.hasRetreated;
        copy.retreatedInRound = this.retreatedInRound;

        /*copy.isFirst = this.isFirst;

        copy.turnOrderCannon = this.turnOrderCannon;
        copy.turnOrderMissile = this.turnOrderMissile;*/

        copy.ships = this.ships.map(ship => ship.clone());

        return copy;
    }

}

module.exports = GroupOfShips;
