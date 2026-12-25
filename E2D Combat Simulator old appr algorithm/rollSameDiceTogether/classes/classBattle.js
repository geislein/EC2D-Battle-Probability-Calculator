class Battle {
    constructor(attacker, defender) {
        this.attacker = [];
        this.defender = [];
        this.turnOrder = [];
    }

    // fill ships with attcker and defender array of ships and turnOrder with according dice
    initialiseFleets(fleet1, fleet2) {
        // fill attacker & defender vector with ships
        for(let ship of fleet1) {
            this.defender.push(ship.clone());
            this.defender.at(-1).initiative = defender.at(-1).initiative * 2 + 1;
        }
        for(let ship of fleet2) {
            this.attacker.push(ship.clone());
            this.attacker.at(-1).initiative = attacker.at(-1).initiative * 2;
            this.attacker.at(-1).role = 'attacker'; // all ships are counstructed as 'defender'
        }
    }

    // fill turnOrder vector with dice IS STILL MISSING
    initialiseTurnOrder() {

    }

    // removese all destroyed ships from battle or maybe just implement this in chooseTarget

    // removes all dice of destroyed ships from battle

    // push active dice back or remove it if missile
    nextTurn() {
        if(this.turnOrder[0].type === 'missile') this.turnOrder.shift();
        if(this.turnOrder[0].type === 'cannon') this.turnOrder.push(this.turnOrder.shift());
    }
    
}