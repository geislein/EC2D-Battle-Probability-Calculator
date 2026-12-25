function destructionCombinations(hull) {
	// OBSOLETE. IS IMPLEMENTED AS METHOD 
    // IN CLASS GROUPOFSHIPS
    // Takes a hull value and computes,
    // which combinations of dice are needed
    // to destroy a ship with these hulls. 

    const combinations = [];
    // Vector that will contain the amount of dice needed.
    // Each element will consist of 4 integers. [ y | o | b | r ]
    // First is for the amount of yellow dice needed,
    // second for the amount of orange, etc.

    for(let r = Math.floor((hull + 1) / 4); r >= 0; r--) {
        for(let b = Math.floor((hull + 1) / 3); b >= 0; b--) {
            for(let o = Math.floor((hull + 1) / 2); o >= 0; o--) {
                for(let y = hull + 1; y >= 0; y--) {
                    if(y * 1 + o * 2 + b * 3 + r * 4 === (hull + 1)) {
                        combinations.push([ y, o, b, r]);
                    }
                }
            }
        }
    }
    return combinations;
}