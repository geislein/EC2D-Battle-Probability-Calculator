function damageAllocationSorted(targetFleet, round) {
    // Allocate damage in the order the of
    // the shipGroups vector of the Fleet class.
    // Remaining damage will be dealt with the same priorities.
    // If target fleet ship group vector is accordingly sorted, 
    // this can be used for damage allocations
    // for automa, dpr, dprph, etc.
    // At this point targetFleet.shipGroups.possibleDamage
    // is already filled with the active rolls.

    //console.log(`Function damageAllocationSorted called.`)
    // debug

    for(const group of targetFleet.shipGroups) {
        let possibleDamage = 0;
        for(let i = 0; i < 4; i++) {
            possibleDamage += ( i + 1 ) * group.possibleHits[i];
        }
        //console.log(`Possible damage for ${group.shipType.size} = ${possibleDamage}`);
        // debug
        if(!group.hasRetreated && possibleDamage > 0) {
            group.sortShipsByDamage();
            // Iterates over all shipGroups, that have not retreated
            // & sorts the ships vector.

            for(let overkill = 0; overkill < 4; overkill++) {
                // Kills with less overkill have higher priority within a group.

                for(const ship of group.ships) {
                    if(!ship.isDestroyed) {
                        // Iterates over all undestroyed ships in the group.

                        const combination = group.getBestCombination(ship, overkill);
                        // Returns the best combination to destroy the ship.
                        // Ships with much damage have priority,
                        // since they are in the front of the vector.
                        // If ship cannot be destroyed (with apparent overkill),
                        // the next line will be called with [0, 0, 0, 0].
                        // console.log(`Best combination for ${ship.name} with overkill +${overkill}: ${combination}`);
                        // debug
                        targetFleet.takeDamage(combination, group, ship, round);
                    }
                }
            }
        }
    }

    for(const group of targetFleet.shipGroups) {
        group.sortShipsByDamage();
        if(!group.hasRetreated) {
            for(const ship of group.ships) {
                if(!ship.isDestroyed) {
                    targetFleet.takeDamage(group.possibleHits, group, ship, round);
                    return;
                }
            }
        }
    }
                        
    
}

module.exports = damageAllocationSorted;