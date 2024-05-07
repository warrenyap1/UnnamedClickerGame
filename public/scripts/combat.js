const enemies = [
    {enemyName: "Tree", atk: 0, health: 15,
        description: "An inanimate object. Better not lose this one.",
        victoryText: "The tree topples from your mighty blows.",
        lossText: "????????"
    },
    {enemyName: "Giant Rat", atk: 8, health: 30,
        description: "A rat infesting dungeons and sewers.",
        victoryText: "The grotesque thing scurries off.",
        lossText: "Seems a rodent was too much for you."
    },
    {enemyName: "Goblin Grunt", atk: 10, health: 20,
        description: "A small, agile creature armed with a crude dagger.",
        victoryText: "The goblin drops its weapon and begs for your mercy.",
        lossText: "You were no match for the goblin's swift strikes."
    },
    {enemyName: "Dark Imp", atk: 20, health: 15,
        description: "A mischievous creatures casting minor curses and hexes.",
        victoryText: "The imp dissipates into a puff of smoke.",
        lossText: "The imp cackles at your loss."
    },
    {enemyName: "Skeleton Minion", atk: 22, health: 50,
        description: "Undead warriors armed with rusty swords and shields.",
        victoryText: "It collapses into a heap of bones. You wonder what was holding it together.",
        lossText: "You just got boned."
    },
    {enemyName: "Zombie", atk: 15, health: 70,
        description: "Mindless undead, slow but sturdy and relentless.",
        victoryText: "The zombie collapses to the ground, motionless once again.",
        lossText: "You join the zombie in its undead...ness."
    },
    {enemyName: "Crazed Cultist", atk: 32, health: 100,
        description: "A fanatics wielding a sacrificial dagger and dark magic.",
        victoryText: "The cultist falls to the ground, defeated.",
        lossText: "The cultist doesn't even deem you a worthy sacrifice."
    },
    {enemyName: "Dire Wolf", atk: 30, health: 125,
        description: "Larger and more aggressive than an ordinary wolf.",
        victoryText: "The wolf lets out a final howl before collapsing.",
        lossText: "The wolf overwhelms you with their ferocity."
    },
    {enemyName: "Swamp Slime", atk: 35, health: 130,
        description: "An large, ooze-like creature lurking in murky waters, corroding anything it touches.",
        victoryText: "The slime dissolves into a puddle of goo. Gross.",
        lossText: "The slime's toxins prove to be too much."
    },
    {enemyName: "Bandit Thug", atk: 41, health: 155,
        description: "An outlaw skilled in melee combat and ambush tactics.",
        victoryText: "The bandit flees, dropping some loot behind him.",
        lossText: "Miraculously, you didn't get robbed. Ouch, though."
    },
    {enemyName: "Giant Spiderling", atk: 43, health: 170,
        description: "A venomous spider, child of the Broodmother.",
        victoryText: "The arachnid twitches and stops moving.",
        lossText: "The spider's aggressive attacks made you into its prey."
    },
    {enemyName: "Orc Warlord", atk: 52, health: 250,
        description: "A fierce warrior leading an army, armed with massive axes and plate armor.",
        victoryText: "The warlord falls to his knees in respect as his minions scatter.",
        lossText: "The overwhelming strength of the orc crushes you."
    },
    {enemyName: "Lich Sorcerer", atk: 75, health: 240,
        description: "A powerful necromancer who has achieved undeath, casting devastating spells.",
        victoryText: "The lich's phylactery shatters, ending its dark reign.",
        lossText: "You are consumed by sorcerer's dark magic."
    },
    {enemyName: "Broodmother", atk: 100, health: 300,
        description: "A colossal spider that sees you as nothing more than an inconvenience.",
        victoryText: "It underestimated your ability.",
        lossText: "You're not even a snack."
    },
    {enemyName: "Demon Lord", atk: 110, health: 340,
        description: "An infernal entity commanding legions of lesser demons, capable of corrupting souls.",
        victoryText: "The Demon Lord's essence fades into the abyss, freeing the land from its tyranny.",
        lossText: "Your soul is torn apart by the malevolent presence of the Demon Lord."
    },
    {enemyName: "Wyvern", atk: 148, health: 500,
        description: "A winged reptiles resembling a dragons, known for its agility and lightning-fast strikes.",
        victoryText: "The Wyvern crashes to the ground, defeated, its wings shattered.",
        lossText: "The Wyvern's speed overwhelms your defenses."
    },
    {enemyName: "Elder Treant", atk: 157, health: 680,
        description: "An ancient sentient tree with immense strength and control over plant life.",
        victoryText: "The Elder Treant returns to the earth, its ancient spirit at peace.",
        lossText: "The Elder Treant's roots entangle you, drawing you into the earth."
    },
    {enemyName: "Golem Guardian", atk: 186, health: 800,
        description: "Constructs of stone or metal, nearly invulnerable to conventional weapons.",
        victoryText: "The Golem Guardian collapses into a pile of rubble, its purpose fulfilled.",
        lossText: "Your attacks barely scratch the surface of the Golem Guardian's impenetrable armor."
    },
    {enemyName: "Ancient Dragon", atk: 200, health: 1000,
        description: "A majestic and fearsome beast with mastery over fire and ice.",
        victoryText: "The Ancient Dragon roars one last time before its collapse shakes the earth.",
        lossText: "The scorching flames and biting cold consume you."
    },
    {enemyName: "Vampire Lord", atk: 224, health: 1100,
        description: "A cunning and charismatic undead aristocrat, adept in both combat and manipulation.",
        victoryText: "The Vampire Lord's reign of terror comes to an end as it crumbles to dust.",
        lossText: "You are drained of your life essence by the Vampire Lord's unholy powers."
    },
    {enemyName: "Elemental Titan", atk: 250, health: 900,
        description: "A massive being embodying the raw forces of nature, difficult to defeat.",
        victoryText: "The Elemental Titan disperses into the elements, restoring balance to the world.",
        lossText: "You are crushed under the weight of the giant's elemental fury."
    },
    {enemyName: "Behemoth", atk: 300, health: 1100,
        description: "A gigantic creature roaming remote wilderness areas, causing widespread destruction.",
        victoryText: "The Behemoth falls to the ground with a mighty roar, its rampage ended.",
        lossText: "Your efforts to stop the Behemoth are futile against its immense power."
    }
];

//player stats
let maxHealth = 20;
let playerHealth = 20;
let atk = 3;
let def = 3;
let critChance = 0.00;
let critDamage = 0.20;

let combatProwess = 0;
function updateProwess(){
    combatProwess = ((critChance * critDamage) * atk + atk) + (maxHealth/10) + def;
    console.log(combatProwess);
}
//updateProwess();

function updateHealthBar() {
    $("#playerHealthbarText").text("Your health: ");
    if (playerHealth < 0){
        $("#playerHealthbarText").append(`0/${maxHealth}`);
    }else{
        $("#playerHealthbarText").append(`${playerHealth}/${maxHealth}`);
    }
    $("#playerHealthbarFill").css("width", playerHealth/maxHealth * 100 + "%");
}

//enemy stats
let enemyATK;
let enemyMaxHealth;
let enemyCurrHealth;
let thisEnemy;

function updateEnemyHealth(){
    $("#enemyHealthbarText").text(`${thisEnemy.enemyName} health: `);
    if (enemyCurrHealth < 0){
        $("#enemyHealthbarText").append(`0/${enemyMaxHealth}`);
    }else{
        $("#enemyHealthbarText").append(`${enemyCurrHealth}/${enemyMaxHealth}`);
    }
    $("#enemyHealthbarFill").css("width", enemyCurrHealth/enemyMaxHealth * 100 + "%");
}

let fightInterval;
let inCombat = false;
let enemyRNG;
function initiateCombat(){
    if (inCombat){
        return;
    }
    inCombat = true;
    //selecting enemy
    enemyRNG = Math.round(combatProwess + (Math.random() * 4) - 2);
    console.log(enemyRNG);

    if (enemyRNG < 0){
        enemyRNG = Math.floor(Math.random() * 3);
    }else if(enemyRNG > enemies.length - 1){
        enemyRNG = enemies.length - 1 - Math.floor(Math.random() * 3);
    }

    thisEnemy = enemies[enemyRNG];
    console.log(thisEnemy);

    //initial state
    enemyATK = thisEnemy.atk;
    enemyMaxHealth = thisEnemy.health;
    enemyCurrHealth = thisEnemy.health;
    updateEnemyHealth();

    $("#flavorText").text(thisEnemy.description);
    $("#enemyName").text(thisEnemy.enemyName);
    $("#enemyHealth").text(`${enemyCurrHealth}/${enemyMaxHealth}`);

    //the fight
    fightInterval = setInterval(() => {
        playerAction();
        setTimeout(enemyAction, 1000);
    }, 2000);
}

function playerAction(){
    if (!inCombat){
        return;
    }

    //reset text style
    $("#actionText").css("font-style", "normal");
    $("#actionText").css("color", "black");
    $("#actionText").css("text-align", "left");

    //calculate damage
    let range = (Math.random() * (atk * 0.2)) - (atk * 0.1);
    let damage = atk + range;
    let crit = false;

    if (Math.random() < critChance){
        damage = damage * (critDamage + 1);
        crit = true;
    }
    damage = Math.round(damage);

    //player feedback
    $("#actionText").text(`You dealt ${damage} damage to the ${thisEnemy.enemyName}.`); 
    if (crit){
        $("#actionText").prepend("Critical Hit! ");
        $("#actionText").css("font-style", "italic");
        $("#actionText").css("color", "red");
    }
    enemyCurrHealth -= damage;
    updateEnemyHealth();
    if(enemyCurrHealth <= 0){
        victory();
    }
}

function enemyAction(){
    if (!inCombat){
        return;
    }
    
    //reset text style
    $("#actionText").css("font-style", "normal");
    $("#actionText").css("color", "black");
    $("#actionText").css("text-align", "right");

    //calculate damage
    let range = (Math.random() * (thisEnemy.atk * 0.2)) - (thisEnemy.atk * 0.1);
    let damage = Math.round(thisEnemy.atk + range);
    let crit = false;

    if (Math.random() < critChance){
        damage -= def * (critDamage + 1);
        crit = true;
    }else{
        damage -= def;
    }
    damage = Math.round(damage);

    if (damage > 0){
        playerHealth -= damage;
        $("#actionText").text(`${thisEnemy.enemyName} struck you for ${damage} damage.`); 
    }else{
        $("#actionText").text(`${thisEnemy.enemyName} was too weak to hurt you.`);
    }

    if (crit){
        $("#actionText").prepend("Critical Block! ");
        $("#actionText").css("font-style", "italic");
        $("#actionText").css("color", "red");
    }

    updateHealthBar();
    if(playerHealth <= 0){
        defeat();
    }
}

//end combat
function victory(){
    inCombat = false;
    combatProwess += 0.5;
    clearInterval(fightInterval);

    //random drops
    let randDrop = false;
    let randDropMsg = "";
    if (Math.random() < Math.pow(enemyRNG/20, 2)){
        randDrop = true;
        moreRng = Math.floor(Math.random() * 21);
        if (moreRng <= 5){ //0 - 5
            atk += 1;
            randDropMsg = "+1 ATK";
            updateStats();
        }else if (moreRng <= 11){ //6 - 11
            def += 1;
            randDropMsg = "+1 DEF";
        }else if (moreRng <= 14){ //12 - 14
            atk += 2;
            randDropMsg = "+2 ATK";
            updateStats();
        }else if (moreRng <= 17){ //15 - 17
            def += 2;
            randDropMsg = "+2 DEF";
            updateStats();
        }else if (moreRng <= 19){ //18 - 19
            atk += 3;
            randDropMsg = "+3 ATK";
            updateStats();
        }else if (moreRng <= 21){ //20 - 21
            def += 3;
            randDropMsg = "+3 DEF";
            updateStats();
        }else{                      //22
            critDamage += 0.10;
            randDropMsg = "10% CRIT Damage";
            updateStats();
        }
    }

    $("#flavorText").text(thisEnemy.victoryText);

    let base = (thisEnemy.health * ((thisEnemy.atk + 1)/2))/4;
    let range = (Math.random() * (base * 0.5)) - (base * 0.25);
    let shardReward = Math.round(base + range);

    setTimeout(() =>{
        //reset style 
        $("#actionText").css("font-style", "normal");
        $("#actionText").css("color", "black");
        $("#actionText").css("text-align", "left");

        playerHealth = maxHealth;
        updateHealthBar();

        $("#actionText").text(`You won ${shardReward} shards.`);
        if (randDrop){
            $("#actionText").append(`You also found ${randDropMsg}.`);
        }
        shards += shardReward;
    }, 1100);
}

function defeat(){
    inCombat = false;
    if (combatProwess > 0){
        combatProwess -= 0.5;
    }
    clearInterval(fightInterval);
    $("#flavorText").text(thisEnemy.lossText);
    setTimeout(() =>{
        playerHealth = maxHealth;
        updateHealthBar();
    }, 2000);
}