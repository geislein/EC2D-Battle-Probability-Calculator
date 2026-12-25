class ShipType {
    // Ship types of ships, that take part in a battle.
    // Stores all the properties and the amount of ships participating.
    // Also stores wether they are attackers or defenders.
    constructor({faction = "Unknown", size = "Unknown", amount = 1, 
        initiative = 0, hulls = 0, 
        computers = 0, shields = 0, 
        yellowCannons = 0, orangeCannons = 0, 
        blueCannons = 0, redCannons = 0, 
        yellowMissiles = 0, orangeMissiles = 0, 
        blueMissiles = 0, redMissiles = 0
    }) {
        this.faction = faction;
        this.size = size;
        this.amount = amount;
        this.initiative = initiative;
        this.hulls = hulls;
        this.computers = computers;
        this.shields = shields;
        this.yellowCannons = yellowCannons;
        this.orangeCannons = orangeCannons;
        this.blueCannons = blueCannons;
        this.redCannons = redCannons;
        this.yellowMissiles = yellowMissiles;
        this.orangeMissiles = orangeMissiles;
        this.blueMissiles = blueMissiles;
        this.redMissiles = redMissiles;
    }
}

module.exports = ShipType;