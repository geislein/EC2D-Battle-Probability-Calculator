function calculateProbabilitiesSimulation(attackerFleet, defenderFleet, depth) {
    // Monte Carlo simulation to calculate winning chances of attackerFleet.
    // Depth states how many times this battle  will be simulated.
    // Probability will be returned as a value between 1 and 0.

    // console.log(`Function calculateProbabilitiesSimulation called. Depth = ${depth}`);
    // debug



    const simulateBattle = require(`./simulateBattle`)
    // Imports required function.


    if(attackerFleet.role !== `attacker` || 
        defenderFleet.role !== `defender`
    ) {
        throw new Error(`Wrong fleet roles detected.`);
    }


    if(depth === 0) {
        throw new Error(`You donkey! 0 simulations you want, 0 brains you have.`);
    }

    let wins = [0, 0, 0];
    // Stores amount of wins in this manner: 
    // [attacker, draws, defender]
    let attackers = [];
    let defenders = [];
    for(let i = 0; i < depth; i++) {
        // console.log(`\ncalcProbSim: Loop ln 30, iteration = ${i}`);
        // debug
        let attackerCopy = attackerFleet.clone();
        let defenderCopy = defenderFleet.clone();
        // Clones are needed, so that the original
        // instances are not changed;
        let outcome = simulateBattle(attackerCopy, defenderCopy);
        attackers.push(attackerCopy);
        defenders.push(defenderCopy);
        if(outcome === 'attacker') {
            wins[0] += 1;
        }
        else if(outcome === 'defender') {
            wins[2] += 1;
        }
        else if(outcome === 'draw') {
            wins[1] += 1;
        }
        else {
            throw new Error(`Invalid outcome in battle ${i} in calculateProbabilitiesSimulation.`);
        }
        // console.log(`calcProbSim: Loop ln 30, iteration = ${i}, ending`);
        // debug

    }
    return wins[0] / depth;
}

module.exports = calculateProbabilitiesSimulation;