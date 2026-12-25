function simulateBattle(battle) {
// Simulates a battle recursively. Returns the array of ships of victorious fleet.

    // abort if there are no attackers or defenders left
    if(battle.attacker.length === 0) return battle.defender;
    if(battle.defender.length === 0) return battle.attacker;

    // roll active dice, remove misses and add computer bonus
    activeDice = battle.turnOrder[0];
    activeDice.roll();
    let safeHits = activeDice.rolls.filter(zahl => zahl = 6).length();
    activeDice.rolls = activeDice.rolls.filter(zahl => zahl != 6 && zahl != 1).map(x => x + activeDice.ship.computerBonus); // remove 6s and 1s then add computer

    // allocate hits and remove ships and their dice if destroyed
    if(activeDice.target === 'attacker') chooseTarget(safeHits, activeDice.damage, activeDice.rolls, battle.attacker);
    if(activeDice.target === 'defender') chooseTarget(safeHits, activeDice.damage, activeDice.rolls, battle.defender);
    battle.removeDestroyedShip();
    battle.removeDestroyedDice();

    // reset rolls of active dice
    activeDice.rolls = [];

    // recursively calculate next battle round
    battle.nextTurn();
    return simulateBattle(battle);
}