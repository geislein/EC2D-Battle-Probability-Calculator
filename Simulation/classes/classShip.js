class Ship {
    // Instance of ship, that stores information
    // about type, damage taken and wether the missiles have been used already.
    // Its the main instance, that is being used to calculate battle outcome.
    // Ship type is merely a reference, that exists before battle.
    // Ships will only be constructed for a specific battle.
    // If destroyed this instance will no longer fire cannons or missiles 
    // and is no longer a valid target for opposing ships.
    
    constructor({name, dmg = 0}) {
        this.name = name; 
        // Planta Interceptor 1, Oregon Crusier 3, etc.
       
        this.damageTaken = dmg; 
        // How many hits have been sustained.
        this.isDestroyed = false;
        // Better than just removing the ship, 
        // because the information about the round would be lost.
        this.destroyedInRound = -1; 
        // Value -1 states, that ship is not destroyed. 
        // Round 0 is missile round and also a possible value.
    }

    clone() {
        const copy = new Ship({
            name: this.name,
            dmg: this.damageTaken
        });

        copy.isDestroyed = this.isDestroyed;
        copy.destroyedInRound = this.destroyedInRound;

        return copy;
    }

}

module.exports = Ship;
