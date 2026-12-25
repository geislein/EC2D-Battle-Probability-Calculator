function simulateBattle(attackerFleet, defenderFleet) {
    // Simulates a battle between two fleets. 
    // If both Fleets are destroyed,
    // or have no cannons left to fire, it's called a draw.
    // Ship groups fire alternately according to initiative.
    // 

    // console.log(`Function simulateBattle called.\n`);
    /* console.log(`Attacker:`);
    for(const group of attackerFleet.shipGroups) {
        for(const ship of group.ships) {
            console.log(`${ship.name}: dmg: ${ship.damageTaken} | destr: ${ship.isDestroyed} | rd: ${ship.destroyedInRound} | role: ${group.role}`);
        }
    }
    console.log(`\nDefender:`);
    for(const group of defenderFleet.shipGroups) {
        for(const ship of group.ships) {
            console.log(`${ship.name}: dmg: ${ship.damageTaken} | destr: ${ship.isDestroyed} | rd: ${ship.destroyedInRound} | role: ${group.role}`);
        }
    } */
   // debug

    const getTurnOrder = require(`./getTurnOrder`);
    const damageAllocationSorted = require(`./damageAllocationSorted`);
    const createPossibleHits = require(`./createPossibleHits`);
    // Imports required functions.

    const turnOrder = getTurnOrder(attackerFleet, defenderFleet);
    //console.log(`turnOrder = `); // Debug
    //console.log(turnOrder); // Debug
    // Sort both fleets ship groups by initiative.
    // Give defender the advantage in case of a draw.

    let round = -1;
    let turn = 0;
    // Counts combat rounds. +1 everytime the first ship group acts.
    // Turn holds how many rolls where made.
    // -1 states, that there has been no round yet.
    // Missiles will be considered as round 0.
    while(attackerFleet.hasEngagedShips && 
            defenderFleet.hasEngagedShips
        ){
        round += 1;
        //console.log(`\nsimBat: loop ln 39, round = ${round}, start -> new round`);
        // Debug

        if(round > 50){
            console.log(`WARNING: Maximum amount of battle rounds reached.`)
            break;
        }
        for(let i = 0; i < turnOrder.length; i++) {
            const activeShipGroup = turnOrder[i];
            //console.log(`\nsimBat: loop ln 50, round = ${round}, turn = ${turn} -> New turn\nActive ship group = ${activeShipGroup.shipType.faction} ${activeShipGroup.shipType.size}`);
            if(!activeShipGroup.hasRetreated 
                && activeShipGroup.ships.some(ship => !ship.isDestroyed)
            ) {
                //console.log(`if ln 53 entered. -> Ship group still active`)
                //console.log(activeShipGroup.role);
                // debug
                turn += 1;
                if(!activeShipGroup.missilesReady &&
                    activeShipGroup.shipType.yellowCannons === 0 &&
                    activeShipGroup.shipType.orangeCannons === 0 &&
                    activeShipGroup.shipType.blueCannons === 0 &&
                    activeShipGroup.shipType.redCannons === 0                    
                    ) {
                        if(activeShipGroup.role === `attacker`) {
                            attackerFleet.retreatShipGroup(activeShipGroup, round);
                        }
                        else {
                            defenderFleet.retreatShipGroup(activeShipGroup, round);
                        }
                }
                else if(activeShipGroup.role === `attacker`){
                    //console.log(`if ln 48 entered. -> Attacker firing`)
                    //debug
                    createPossibleHits(activeShipGroup, defenderFleet);
                    damageAllocationSorted(defenderFleet, round);
                }
                else if(activeShipGroup.role === `defender`){
                    // console.log(`else if ln 64 entered. -> Defender firing`)
                    // debug
                    createPossibleHits(activeShipGroup, attackerFleet);
                    damageAllocationSorted(attackerFleet, round);
                }
            }            
        }
        // console.log(`loop ln 50 end. -> Round ${round} ends`);
        // debug
    }
    // Let's the ship groups attack in order with their initiative.

    /* console.log(`\n\nResults:`);
    console.log(`\nAttacker:`);
    for(const group of attackerFleet.shipGroups) {
        for(const ship of group.ships) {
            console.log(`${ship.name}: dmg: ${ship.damageTaken} | destr: ${ship.isDestroyed} | rd: ${ship.destroyedInRound}`);
        }
    }
    console.log(`\nDefender:`);
    for(const group of defenderFleet.shipGroups) {
        for(const ship of group.ships) {
            console.log(`${ship.name}: dmg: ${ship.damageTaken} | destr: ${ship.isDestroyed} | rd: ${ship.destroyedInRound}`);
        }
    }*/
    // Display results of battle

    if(attackerFleet.hasEngagedShips) {
        return 'attacker';
    }
    else if(defenderFleet.hasEngagedShips) {
        return 'defender';
    }
    return 'draw'; // draw

}

module.exports = simulateBattle;
