const createPossibleHits = require("./functions/simulation/createPossibleHits");

function mainTest() {
    /*Date 23.07.26
    Functions ready for testing:
    1. calculateProbabilitiesSimulation
        -> 2.
    2. simulateBattle
        -> 3. a)
        -> 3. b)
        -> 3. c)
    3.  a) getTurnOrder
            -> none
        b) damageAllocationSorted
            -> none
        c) createPossibleHits
            -> none
    Implemented Classes atm:
    1. Fleet
        -> 2., 3., 4.
    2. GroupOfShips
        -> 3., 4.
    3. Ship
        -> none
    4. ShipType
        -> none
    */

    console.log("Programm mainTest started.");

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

    /* const readline = require('readline');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question('Hulls: ', (answer) => {
        const hulls = Number(answer);

        console.log(hulls);

        rl.close();
    }); */
    // Set hull variable via terminal.

    const oregonDreadnought = new ShipType({
        faction: `Oregon`, size: `Dreadnought`,
        initiative: 3, hulls: 2,
        computers: 1, shields: 0,
        yellowCannons: 2,
        orangeCannons: 0, redCannons: 0
    });
    // Oregon dreadnought
    
    const oregonInterceptor = new ShipType({
        faction: `Oregon`, size: `Interceptor`,
        initiative: 5, hulls: 0,
        computers: 0, shields: 0,
        yellowCannons: 1,
        redCannons: 0      
    });
    // Oregon interceptor

    const oregonFleet = new Fleet(`attacker`);
   // oregonFleet.addShipGroup(oregonDreadnought, 1);
    oregonFleet.addShipGroup(oregonInterceptor, 1);
    // Create Oregon fleet

    /*console.log(oregonFleet);
    console.log();
    console.log(oregonFleet.shipGroups);
    console.log();
    for(const group of oregonFleet.shipGroups){
        for(const ship of group.ships) {
            console.log(ship);
        }
    }*/
    //debug

    const plantaCruiser = new ShipType({
        faction: 'Planta', size: 'Cruiser',
        initiative: 1, hulls: 1,
        computers: 1,
        yellowCannons: 1,
        yellowMissiles: 0
    });
    // Planta cruiser

    const plantaStarbase = new ShipType({
        faction: 'Planta', size: 'Starbase',
        initiative: 2, hulls: 2,
        computers: 2,
        yellowCannons: 1,
        blueCannons: 0,
        yellowMissiles: 0
    });
    // Planta Starbase

    const plantaInterceptor = new ShipType({
        faction: 'Planta', size: 'Interceptor',
        initiative: 1,
        computers: 1,
        yellowCannons: 1,
        blueCannons: 0
    });
    // Planta interceptor

    const plantaFleet = new Fleet(`defender`);
    plantaFleet.addShipGroup(plantaCruiser, 1);
    plantaFleet.addShipGroup(plantaStarbase, 1);
    plantaFleet.addShipGroup(plantaInterceptor, 1);
    // Create Planta fleet.

    /* console.log(plantaFleet.shipGroups[0].ships);
    console.log(`Planta fleet role: ${plantaFleet.role}`);
    for(const group of plantaFleet.shipGroups) {
        console.log(`${group.shipType.faction} ${group.shipType.size} role: ${group.role}`)
    } */
    // debug

    const terranInterceptor = new ShipType({
        faction: `Terran`, size: `Interceptor`,
        initiative: 4,
        yellowCannons: 1
    });

    const terranFleet = new Fleet(`defender`);
    terranFleet.addShipGroup(terranInterceptor, 1);

    /*const testFleetHulls = new Fleet(`defender`);
    const testFleetCannons = new Fleet(`attacker`);
    for(let i = 0; i < 10; i++) {
        const testTypeH = new ShipType({faction: `Test`, size: `H${i} Ship` , hulls: i});
        testFleetHulls.addShipGroup(testTypeH, 1);
    }
    const testTypeC = new ShipType({faction: `Test`, size: `C Ship` , yellowCannons: 0, orangeCannons: 0, blueCannons: 1, redCannons: 1, computers: 2});
    const testTypeOC = new ShipType({faction: `Test`, size: `OC Ship` , orangeCannons: 1, computers: 2});
    const testTypeBC = new ShipType({faction: `Test`, size: `BC Ship` , blueCannons: 1, computers: 2});
    const testTypeRC = new ShipType({faction: `Test`, size: `RC Ship` , redCannonsS: 1, computers: 2});
    testFleetCannons.addShipGroup(testTypeC, 4);
    testFleetCannons.addShipGroup(testTypeOC, 4);
    testFleetCannons.addShipGroup(testTypeBC, 4);
    testFleetCannons.addShipGroup(testTypeRC, 4);
    for(const group of testFleetCannons.shipGroups) {
        group.missilesReady = false;
    }
    createPossibleHits(testFleetCannons.shipGroups[0], testFleetHulls);
    for(const group of testFleetHulls.shipGroups) {
        for(let overkill = 0; overkill < 4; overkill++) {
            console.log(`Best combination for ${group.ships[0].name} with overkill+${overkill} = ${group.getBestCombination(group.ships[0],overkill)}`);
        }
        console.log();
    }*/
    // Test of getBestCombination in classGroupOfShips

    // let chance = calculateProbabilitiesSimulation(oregonFleet, plantaFleet, 1000);
    let chance = calculateProbabilitiesSimulation(oregonFleet, terranFleet, 1000);
    console.log(`Win chance for attacker = ${chance}`);
}

mainTest();