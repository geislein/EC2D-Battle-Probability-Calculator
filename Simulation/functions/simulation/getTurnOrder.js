function getTurnOrder(attackerFleet, defenderFleet) {

    // console.log(`Function getTurnOrder called.`);
    // debug

    const sortedGroups = [
        ...attackerFleet.shipGroups,
        ...defenderFleet.shipGroups
    ];

    sortedGroups.sort((a, b) => {

        // Höhere Initiative zuerst
        if (a.shipType.initiative !== b.shipType.initiative) {
            return b.shipType.initiative - a.shipType.initiative;
        }

        // Bei gleicher Initiative:
        // Verteidiger vor Angreifer

        const aIsDefender =
            defenderFleet.shipGroups.includes(a);

        const bIsDefender =
            defenderFleet.shipGroups.includes(b);

        if (aIsDefender && !bIsDefender) {
            return -1;
        }

        if (!aIsDefender && bIsDefender) {
            return 1;
        }

        return 0;
    });

    /* console.log(`Turn Order = `);
    let i = 0;
    for(const group of sortedGroups) {
        i++;
        console.log(i, group.shipType.faction, group.shipType.size);
    }*/
   // debug

    return sortedGroups;
}

module.exports = getTurnOrder;