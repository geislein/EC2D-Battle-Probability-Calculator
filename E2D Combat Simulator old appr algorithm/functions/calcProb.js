// import classes
const { Battle } = require('../classes/classBattle.js');
const { Fleet } = require('../classes/classFleet.js');
const { Ship } = require('../classes/classShip.js');
const { ShipType } = require('../classes/classShipType.js');
const { Dice } = require('../classes/classDice.js');

var counter = 0;
const maxDepth = 50;
const minProbability = 0.00001;
    
function calcProb(battle) {
    // >>>DEBUG<<< console.log("Calling with: ", battle); // >>>DEBUG<<<
    console.log("Attacker: ", battle.attacker); // >>>DEBUG<<<
    console.log("Defender: ", battle.defender); // >>>DEBUG<<<
    // >>>DEBUG<<< console.log("Dice 1: ", battle.turnOrder[0]); // >>>DEBUG<<<
    // >>>DEBUG<<< console.log("Dice 2: ", battle.turnOrder[1]); // >>>DEBUG<<<
    counter += 1;
    //console.log("counter = ", counter, "\tdepth = ", battle.depth, "\tprobability = ", battle.probability); // >>>DEBUG<<<

    // return if either attacker or defender have no ships left at this point
    if (battle.attacker.ships.length === 0) {
        //console.log(">>>ABORT<<< Defender wins");
        return 0;
    }
    if (battle.defender.ships.length === 0) {
        //console.log(">>>ABORT<<< Attacker wins");
        return 1;
    }

    // abort if probability for this call is too low
    if (battle.probability < minProbability) {
        //console.log(">>>ABORT<<< - branch not significant");
        return Math.round(Math.random()); // it doesnt matter who wins, if chance for this happening is too low
    }

    // increase depth = number of recursive calls of this function to get to this battle
    battle.depth += 1;
    
    // abort if too far away from first call
    if (battle.depth > maxDepth) {
        //console.log(">>>ABORT<<< - maximum depth reached");
        return Math.round(Math.random());
    }

    // get active dice
    let activeDice = battle.turnOrder[0].clone();

    // decide wether attacker or defender is rolling and set the array of targets for the active dice
    let possibleTargets = [];
    // >>>DEBUG<<< console.log("Defender Ships: ", battle.defender.ships) // >>>DEBUG<<<
    // >>>DEBUG<<< console.log("Attacker Ships: ", battle.attacker.ships) // >>>DEBUG<<<
    if (activeDice.targets === 'defender') possibleTargets = battle.defender.ships;
    if (activeDice.targets === 'attacker') possibleTargets = battle.attacker.ships;
    // >>>DEBUG<<< console.log("Possible targets for active dice: ", possibleTargets) // >>>DEBUG<<<

//ACHTUNG er scheint den aktiven Würfel nicht richtig zu wechseln!!!

    /* get minimum roll for hit for every ship and for all ships together */
    let minRollVector = []
    let minimumRoll = 6;
    for(let target of possibleTargets){
        // >>>DEBUG<<< console.log("Active Dice = ", activeDice); >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Computer Bonus vom aktiven Würfel = ", activeDice.ship.type.computerBonus); >>>DEBUG<<<
        minRollVector.push(target.minRoll(activeDice));
    }
    minimumRoll = Math.min(...minRollVector);
    //console.log("Minimum roll of active Dice = ", minimumRoll); //>>>DEBUG<<<

    /* create vector of new battles with damaged ships.
    also ships will be destroyed here eventually.
    first element is the battle, where active dice did not deal dmg.
    active dice is pushed to the back of the new battles.*/
    let battles = [];
    battles.push(battle.clone());
    battles[0].nextDice();
    battles[0].probability *= ( minimumRoll - 1 ) / 6;
    let probabilities = [];
    probabilities[0] = calcProb(battles[0]);
    let hitWith = []; // vector that holds vectors for every roll (2-5). for every ship possibly hit by this roll, they hold the chance for attackers to win after that hit
    for (let i = 2; i <=5; i++) hitWith[i] = [];
    // >>>DEBUG<<< console.log(possibleTargets); // >>>DEBUG<<<
    for (let ship of possibleTargets) {
        ship.damage += activeDice.damage// damages ship in battle class, since possibleTargets is only a pointer
        battles.push(battle.clone()); // creates a deep copy of the battle
        // >>>DEBUG<<< console.log(battles.at(-1)); // >>>DEBUG<<<
        battles.at(-1).nextDice(); // processes this copys turn order
        // >>>DEBUG<<< console.log("Rekursiver aufruf von ", battles.at(-1)); // >>>DEBUG<<<
        // >>>DEBUG<<< console.log("Aktiver Würfel von Ship: ", activeDice.ship); // >>>DEBUG<<<
        // >>>DEBUG<<< for(let tmp of battle.defender.ships) console.log("<calcProb.js> 78: Defender: ", tmp.name, " Damage: ", tmp.damage); //>>>DEBUG<<<
        // >>>DEBUG<<< for(let tmp of battle.attacker.ships) console.log("<calcProb.js> 79: Attacker: ", tmp.name, " Damage: ", tmp.damage); //>>>DEBUG<<<
        // >>>DEBUG<<< console.log("<calcProb.js> 81:\tCall removeDestroyed"); //>>>DEBUG<<<
        battles.at(-1).removeDestroyed(); // removes ship and its dice if destroyed
        // >>>DEBUG<<< for(let tmp of battle.defender.ships) console.log("<calcProb.js> 82: Defender: ", tmp.name, " Damage: ", tmp.damage); //>>>DEBUG<<<
        // >>>DEBUG<<< for(let tmp of battle.attacker.ships) console.log("<calcProb.js> 83: Attacker: ", tmp.name, " Damage: ", tmp.damage); //>>>DEBUG<<<
        battles.at(-1).probabilities *= ( 7 - ship.minRoll(activeDice) ) / 6;
        probabilities.push(calcProb(battles.at(-1))); // creates vectors of probabilities of new battles
        // >>>DEBUG<<< console.log("Minimum roll for this target = ", ship.minRoll(activeDice)); //>>>DEBUG<<<
        for(let i = 2; i <= 5; i++) {
            if(ship.minRoll(activeDice) <= i) hitWith[i].push(probabilities.at(-1));
            // >>>DEBUG<<< console.log("hitWith vector = ", hitWith); //>>>DEBUG<<<
        }
        ship.damage -= activeDice.damage// resets damage in current ship in battle class
    }

    // Create vector of possible ship hits for numbers 2-5 rolled


    /* Return 1/6 of the sum of chances for the attacker to win the
    battle for each possible number rolled.
    Of all possible damage allocations the best for active dice has to
    be chosen.
    If defender is shooting, it means to minimize chances for attacker.
    If attacker is shooting, it means to maximize chances for attacker. */
    if (activeDice.targets === 'defender') {
        for (let i = 2; i <= 5; i++) hitWith[i].push(0);
        //console.log("Defender got hit"); //>>>DEBUG<<<
        //console.log("hitWith vector = ", hitWith); //>>>DEBUG<<<
        return ( ( ( minimumRoll - 1 ) / 6 ) * probabilities[0] + // chance of not hitting at all
            Math.max(...hitWith[2]) / 6 + // best chance for win, when rolling 2
            Math.max(...hitWith[3]) / 6 + // best chance for win, when rolling 3
            Math.max(...hitWith[4]) / 6 + // best chance for win, when rolling 4
            Math.max(...hitWith[5]) / 6 + // best chance for win, when rolling 5
            Math.max(...probabilities.slice(1)) / 6 // best chance for win, when rolling 6 (all ships can be hit)
            );
    }
    if (activeDice.targets === 'attacker') {
        for (let i = 2; i <= 5; i++) if (hitWith[i].length === 0) hitWith[i].push(0);
        // >>>DEBUG<<< console.log("Attacker got hit"); //>>>DEBUG<<<
        return ( ( ( minimumRoll - 1 ) / 6 ) * probabilities[0] +
            Math.min(...hitWith[2]) / 6 + // best chance for win, when rolling 2
            Math.min(...hitWith[3]) / 6 + // best chance for win, when rolling 3
            Math.min(...hitWith[4]) / 6 + // best chance for win, when rolling 4
            Math.min(...hitWith[5]) / 6 + // best chance for win, when rolling 5
            Math.min(...probabilities.slice(1)) / 6 // best chance for win, when rolling 6 (all ships can be hit)
            );
    }


    /* OLD FUNCTION HERE - NOT WORKING
    calculate the chances of the attacker winning this battle.
    first expression is the chance of winning after this dice missed.
    if something higher than  minRoll has ben rolled, there will be damage.
    the recursion for other rolls will be called with the battles with the
    corresponding ships.
    from all possible targets the one with the best chances will be chosen.
    if it is a defenders dice this means to take the minimum of all chances.
    if it is an attackers dice it means to take the maximum of all chances.
    this ensures the best possible target for the dice will be picked at the
    cost of many recursion calls. (length of target array per iteration)

    const recursions = [];
    battles[0].probability = ( 7 - minRoll ) / 6 * battle.probability;
    recursions[0] = calcProb(battles[0]);
    for (let i = 1; i < battles.length; i++) {
        battles[i].probability = ( 7 - minRollVector[i-1] ) / 6
        recursions[i] = calcProb(battles[i]);
    }
    if (activeDice.targets === 'defender') { // defenders are beeing hit
        return ( ( ( 7 - minRoll ) ) * recursions[0] 
            + Math.max(...recursions) ) 
            * 1 / 6;
    }
    if (activeDice.targets === 'attacker') { // attackers are beeing hit
        return ( recursions[0] + Math.min(...recursions) ) * battle.probability;    
    }
    */
}

module.exports = { calcProb };