const GroupOfShips = require('./classGroupOfShips');
const Ship = require('./classShip');

class Fleet {
    // Contains all ships of a participating fleet.
    // 
    constructor(role, canRetreat = true) {
        this.role = role; // attacker or defender
        
        this.canRetreat = canRetreat; 
        // true or false, is determined before battle starts.
        this.hasEngagedShips = true;
        // Wether there are ships in the fleet,
        // that are not retreated or destroyed.
        // Will be updated in corersponding methods.

        this.shipGroups = [];//this.ships = []; 
        // Vector that contains all groups of ships
        // of the fleet sorted by initiative.
        // Each group holds ships of one shipType.
        // Ships will be added later or manually.
        

        this.averageShieldValue = 0; // Used for certain methods to allocate damage from the opposing fleet.
        // Will be set, when ships have been added.
        // Needs to be updated everytime a ship is destroyed.
        this.averageShieldValuePerHull = 0; // Same as above.
    }

    /*addship(shipType, amount) {
        for(let i = 0; i < amount; i++) {
            this.ships.push(new ship(`${shipType.name} ${i+1}`, 0, false));
        }
    }*/

    retreatShipGroup(shipGroup, round) {
        if(this.canRetreat &&
            this.shipGroups.includes(shipGroup) &&
            !shipGroup.hasRetreated &&
            !shipGroup.isRetreating) {
            shipGroup.isRetreating = true;
        }
        else if(shipGroup.isRetreating && this.shipGroups.includes(shipGroup)) {
            shipGroup.isRetreating = false;
            shipGroup.hasRetreated = true;
            shipGroup.retreatedInRound = round;
            this.hasEngagedShips = this.shipGroups.some(
                group => !group.hasRetreated && 
                group.ships.some(ship => !ship.isDestroyed)
            );
            //throw new Error(`Invalid input in retreatShipGroup.`);
        }
    }

    addShipGroup(shipType, amountShips) {
        const group = new GroupOfShips(shipType);
        this.shipGroups.push(group);
        group.role = this.role;
        for(let i = 0; i < amountShips; i++) {
            group.ships.push(new Ship({name: `${group.shipType.faction} ${group.shipType.size} ${i+1}`}));
        }
    }

    takeDamage(hits, shipGroup, ship, round){
        // 'hits' is a vector that contains the amount of dice, 
        // that will damage the given ship. [y, o, b, r]
        // 'possibleHits' vector is adjusted accordingly
        // for all ship groups.

        if (hits.every(hit => hit === 0)) {
            return;
        }
        // This method will be called many times with no damage.

        let damage = 0;
        for(let i = 0; i < 4; i++) {
            damage += hits[i] * (i+1);
            for(const group of this.shipGroups) {
                group.possibleHits[i] = Math.max(
                    0,
                    group.possibleHits[i] - hits[i],
                    shipGroup.possibleHits[i] - hits[i]
                );
                // These hits are no longer available for other ships.
                // Groups always maintain the maximum amount of dice 
                // available. -> Worst dice are used first.
                /* AUSGEBESSERT? 
                FEHLER ACHTUNG
                wenn hier ein Schiff mit weniger
                Priorität bessere Schilde hat, läufts nicht. Dadurch,
                dass immer von allen Gruppen abgezogen wird, werden
                automatisch die guten Würfel zuerst verbraucht und
                nicht die schlechten.*/
            }
        }
        // console.log(`${ship.name} receives ${damage} points of damage.`);
        // debug
        shipGroup.takeDamage(ship, damage, round);

        this.hasEngagedShips = this.shipGroups.some(
            group => !group.hasRetreated && 
            group.ships.some(ship => !ship.isDestroyed)
        );

        // console.log(`All ships are destroyed  = ${!this.shipGroups.some(group => !group.hasRetreated && group.ships.some(ship => !ship.isDestroyed))}`);
        // console.log(`All groups have retreated = ${!this.shipGroups.some(group => !group.hasRetreated)}`);
        // console.log(`Fleet still has engaged ships = ${this.hasEngagedShips}`);
        //debug
    }

    clone() {
        const copy = new Fleet(
            this.role,
            this.canRetreat
        );

        copy.hasEngagedShips = this.hasEngagedShips;

        copy.averageShieldValue =
            this.averageShieldValue;

        copy.averageShieldValuePerHull =
            this.averageShieldValuePerHull;

        copy.shipGroups =
            this.shipGroups.map(
                group => group.clone()
            );

        return copy;
    }
}

module.exports = Fleet;
