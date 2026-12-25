function damageAllocationAutoma(dice, targets) {
/* allocates damage like the automa would
    first as many battleships as possible will be destroyed,
    then as manny cruisers aso possible,
    then as many starbases as possible,
    then as many interceptors as possible.
    Remaining damage will be given with the same priority 
    Neutral targets will be treated as interceptors, there can only be one type participating.
    hits holds the number of dice that landed a hti*/

    for(let ship of targets) {
        if(ship.type === 'Dreadnought' && ship.maxHullPoints <= dice.damage * ship.possibleHits) {

        }
    }

}