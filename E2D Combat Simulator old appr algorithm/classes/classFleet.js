class Fleet {
    constructor(canRetreat) {
        this.ships = [];
        this.canRetreat = canRetreat;
    }

    /* do I really need this method?
    maybe add checker, wether new ship is hitting max ships.
    8 interceptors, 4 battle stations, 4 cruisers, 2 dreadnoughts is max.
    neutral fleets have max. 2 ancients, 1 guardian, 1 galactic center */
    addShip(ship) {
        this.ships.push(ship);
    }

    clone() {
        const newFleet = new Fleet(this.canRetreat);
        newFleet.ships = this.ships.map(ship => ship.clone());
        return newFleet;
    }
}

module.exports = { Fleet };