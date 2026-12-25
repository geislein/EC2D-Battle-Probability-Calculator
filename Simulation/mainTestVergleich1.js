function mainTestVergleich1() {

    console.log("Programm mainTestVergleich1 started.");

    const Fleet = require(`./classes/classFleet`);
    const Ship = require(`./classes/classShip`);
    const GroupOfShips = require(`./classes/classGroupOfShips`);
    const ShipType = require(`./classes/classShipType`);
    // Import classes.

    //const simulateBattle = require(`./functions/simulation/simulateBattle`);
    //const getTurnOrder = require(`./functions/simulation/getTurnOrder`);
    //const damageAllocationSorted = require(`./functions/simulation/damageAllocationSorted`);
    //const createPossibleHits = require(`./functions/simulation/createPossibleHits`);
    const calculateProbabilitiesSimulation = require(`./functions/simulation/calculateProbabilitiesSimulation`);
    // Import required functions.
     
    const oregonCruiser = new ShipType({
        faction: `Oregon`, size: `Cruiser`,
        initiative: 1, hulls: 2,
        computers: 4, shields: 0,
        yellowCannons: 2,
        orangeCannons: 0, redCannons: 0
    });
    // Oregon dreadnought
    
    const oregonInterceptor = new ShipType({
        faction: `Oregon`, size: `Interceptor`,
        initiative: 2, hulls: 0,
        computers: 4, shields: 0,
        yellowCannons: 1,
        redCannons: 0      
    });
    
    
    const oregonFleet = new Fleet(`attacker`);
    oregonFleet.addShipGroup(oregonCruiser, 1);
    oregonFleet.addShipGroup(oregonInterceptor, 3);
    // Create Oregon fleet

    const terranDreadnought = new ShipType({
        faction: `Terran`, size: `Dreadnought`,
        initiative: 3,
        computers: 4,
        yellowCannons: 3,
        blueCannons: 1
    });

    const terranFleet = new Fleet(`defender`);
    terranFleet.addShipGroup(terranDreadnought, 1);

    console.log(oregonFleet.shipGroups[0].shipType);
    console.log(oregonFleet.shipGroups[1].shipType);
    console.log(terranFleet.shipGroups[0].shipType);

    let chance = calculateProbabilitiesSimulation(oregonFleet, terranFleet, 100000);
    console.log(`Win chance for attacker = ${chance}`);

}

mainTestVergleich1();