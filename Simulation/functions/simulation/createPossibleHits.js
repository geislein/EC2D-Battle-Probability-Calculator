function createPossibleHits(activeShipGroup, targetFleet) {
    // Throws dice for this combat round.
    // All dice, that can possibly hit, are written into the
    // target fleets ship groups.
    // Computers and shields will already be accounted for.
    // After this the only step, that remains, is to allocate
    // the damage within the target fleet, which is implemented
    // in other functions.

    // console.log(`Function createPossibleHits called.`);
    // console.log(`Active Ship Group = ${activeShipGroup.shipType.faction} ${activeShipGroup.shipType.size}`);
    // debug

    const yellowHits = [];
    const orangeHits = [];
    const blueHits = [];
    const redHits = [];
    const amountShips = activeShipGroup.ships.filter(ship => !ship.isDestroyed).length;

    // console.log(`Missiles ready = ${activeShipGroup.missilesReady}`);
    // debug

    if(!activeShipGroup.missilesReady) {
        for(let i = 0;
            i < activeShipGroup.shipType.yellowCannons * amountShips;
            i++) {
            yellowHits.push(Math.floor(Math.random()*6)+1);
        }
        for(let i = 0;
            i < activeShipGroup.shipType.orangeCannons * amountShips;
            i++) {
            orangeHits.push(Math.floor(Math.random()*6)+1);
        }
        for(let i = 0;
            i < activeShipGroup.shipType.blueCannons * amountShips;
            i++) {
            blueHits.push(Math.floor(Math.random()*6)+1);
        }
        for(let i = 0;
            i < activeShipGroup.shipType.redCannons * amountShips;
            i++) {
            redHits.push(Math.floor(Math.random()*6)+1);
        }
        // console.log(`Cannons fired.`)
    }
    else {
        activeShipGroup.missilesReady = false;
        for(let i = 0;
            i < activeShipGroup.shipType.yellowMissiles * amountShips;
            i++) {
            yellowHits.push(Math.floor(Math.random()*6)+1);
        }
        for(let i = 0;
            i < activeShipGroup.shipType.orangeMissiles * amountShips;
            i++) {
            orangeHits.push(Math.floor(Math.random()*6)+1);
        }
        for(let i = 0;
            i < activeShipGroup.shipType.blueMissiles * amountShips;
            i++) {
            blueHits.push(Math.floor(Math.random()*6)+1);
        }
        for(let i = 0;
            i < activeShipGroup.shipType.redMissiles * amountShips;
            i++) {
            redHits.push(Math.floor(Math.random()*6)+1);
        }
        // console.log('Missiles fired.')
    }
    /* console.log(`Yellow rolls: ${yellowHits}`);
    console.log(`Orange rolls: ${orangeHits}`);
    console.log(`Blue rolls: ${blueHits}`);
    console.log(`Red rolls: ${redHits}`);*/ 
    // debug
    // Creates a vector of rolls of all dice.
    // Takes missiles in the first round and after that only cannons.

    
    for(const group of targetFleet.shipGroups) {
        group.possibleHits.fill(0);
        for(const hit of yellowHits) {
            if(
                hit === 6 || ( 
                    hit !== 1 &&
                    hit + activeShipGroup.shipType.computers - group.shipType.shields > 5 
                )
            ) {
                group.possibleHits[0] +=1;
            }
        }
        for(const hit of orangeHits) {
            if(
                hit === 6 || ( 
                    hit !== 1 &&
                    hit + activeShipGroup.shipType.computers - group.shipType.shields > 5 
                )
            ) {
                group.possibleHits[1] +=1;
            }
        }
        for(const hit of blueHits) {
            if(
                hit === 6 || ( 
                    hit !== 1 &&
                    hit + activeShipGroup.shipType.computers - group.shipType.shields > 5 
                )
            ) {
                group.possibleHits[2] +=1;
            }
        }
        for(const hit of redHits) {
            if(
                hit === 6 || ( 
                    hit !== 1 &&
                    hit + activeShipGroup.shipType.computers - group.shipType.shields > 5 
                )
            ) {
                group.possibleHits[3] +=1;
            }
        }
        // console.log(`Possible hits for ${group.shipType. faction} ${group.shipType.size} = ${group.possibleHits}`);
    }
    // Writes all possible hits in all ship groups of target fleet.
}

module.exports = createPossibleHits;