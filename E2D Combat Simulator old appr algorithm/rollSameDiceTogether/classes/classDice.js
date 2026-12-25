class Dice {
    constructor(amount, dmg, rolls, type) {
        this.amount = amount;
        this.damage = dmg;
        this.rolls = [];
        this.ship = null;
        this.target = 'attacker'; 
        this.type = type; // 'cannon' or 'missile'
    }

    roll() {
        for(i = 0; i < this.amount; i++) {
            this.rolls.push(6 * ( 1 + Math.floor(Math.random())));
        }
    }
}