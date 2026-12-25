// rolls is a vector of allready computer improved dice rolls not containing misses, 
// damage is the amount of damage dealt by the dice
// hits holds the number of safe hits at the start
// targets is the vector of ships that will be hit

// BESSERE IDEE, GIB EINFACH DEN DICE MIT IN DIE FUNKTION. BERECHNE HIER DIE SAAFE HITS UND IM NÄCHSTEN SCCHRITT ERST DIE  COMPUTER
// 
function chooseTarget(hits, damage, rolls, targets) {
    
    // allocate amount of possible hits for each ship
    for(let ship of targets) {
        for(let number of rolls) {
            if( number - ship.shieldMalus >= 6) ship.possibleHits += 1;
        }
        hits = Math.max(hits, ship.possibleHits);
    }

    // here we need many ifs to choose best tactic, automa will be last resort
    damageAllocationAutoma(hits, targets);

    // reset possible hits of ships
    for(let ship of targets) {
        ship.possibleHits = 0;
    }

}