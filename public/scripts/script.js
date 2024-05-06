//Warren Yap way226

let shards = 0;

let buttonHidden = true;
let statsTabHidden = true;

let uiProgress = 0;
const uiArray = [
    //font update
    {text: "UI Update", replyText: "", cost: 5, effect(){
        $("body").addClass("postFont");
        $("button").addClass("postFont");
    }},

    //UI borders
    {text: "Is that all?", replyText: "Nope.", cost: 5, effect(){
        $("#clicker").addClass("borders");
        $("#mainFeed").addClass("borders");
        $("#shopTab").addClass("borders");
    }},

    //adds click multiplier to shop
    {text: "What's that for?", cost: 5, replyText: "This.", effect(){
        $("#shopTitle").text("Shop");
        populateShop(0);
    }},
    
    //adds health bar
    {text: "Can I get something else?", cost: 10, replyText: "Fine, fine. How's this?", effect(){
        $(".healthbar").css("display", "block");
        updateHealthBar();
    }},

    //adds autoclicker to shop
    {text: "It... doesn't do anything.", cost: 20, replyText: "Oops, wrong one.", effect(){
        populateShop(1);
    }},

    //adds auto multiplier to shop
    {text: "But what's that bar for, then?", cost: 30, replyText: "One sec...", effect(){
        populateShop(2);
    }},

    //adds button to fight something
    {text: "Okay...", cost: 30, replyText: "There!", effect(){
        let combatButton = `<div><button type="button" class="postFont" id="combatButton">Fight!</button></div>`
        $("#enemy").addClass("borders");
        $("#clicker").append(combatButton);
        $("#combatButton").on("click", initiateCombat); //this is defined in combat.js
    }},

    //atk boost shop
    {text: "Ouch.", cost: 70, replyText: "Yeah, yeah, I know what you're going to say.", effect(){
        populateShop(3);
    }},

    {text: "That's it?", cost: 80, replyText: "Jeez, give me a second!", effect(){
        populateShop(4);
    }},

    {text: "That's better.", cost: 100, replyText: "Nice to see I'm being appreciated.", effect(){
        $("body").css("background-image", "url('images/background.jpg')");
        $("body").css("background-position", "top");
        $("#clicker").css("background-color", "white");
        $("#mainFeed").css("background-color", "white");
        $("#shopTab").css("background-color", "white");
    }},

    {text: "So what's left?", cost: 400, replyText: "But wait there's more", effect(){
        populateShop(5);
    }},

    {text: "Critting's a thing?", cost: 800, replyText: "Sure is now.", effect(){
        populateShop(6);
    }},

    {text: "Nice.", cost: 800, replyText: "Yep. Here, take more of it", effect(){
        populateShop(7);
    }},

    {text: "The button's still there.", cost: 1500, replyText: "This is the last thing - a stats tab. Have fun!", effect(){
        $("#statsTab").css("display", "flex");
        $("#statsTab").css("background-color", "white");
        $("#statsTab").addClass("borders");
        statsTabHidden = false;
        updateStats();
    }},
];

//initial values for shop items

//stuff for clickBoosters
let numClickMutipliers = 1;
let clickMutiplierCost = 5;

//stuff for autoClickers
let numAutoClickers = 0;
let numAutoMultiplier = 0;
let autoClickerInterval = setInterval(() => {}, null);
let autoClickerCost = 5;
let autoMultiplierCost = 100;

//combat things
let atkIncreaseCost = 30;
let defIncreaseCost = 50;
let critRateIncreaseCost = 100;
let critDamageIncreaseCost = 200;
let healthIncreaseCost = 50;

function updateAutoClicker(){
    clearInterval(autoClickerInterval);
    autoClickerInterval = setInterval(() => {
        shards += numAutoClickers;
    }, 10000 / (numAutoMultiplier + 1));
}

//list of shop items
const shopItems = [
    {itemName: "Click Multiplier", initialCost: 5, ID: "clickMutiplier", effect: function(){
        if (shards >= clickMutiplierCost){
            shards -= clickMutiplierCost;
            numClickMutipliers += 1;
            clickMutiplierCost += 5;
            updateStats();
            $("#clickMutiplier").empty().text(clickMutiplierCost);
        }
    }},

    {itemName: "Auto clicker", initialCost: 5, ID: "autoClicker", effect: function(){
        if (shards >= autoClickerCost){
            shards -= autoClickerCost;
            numAutoClickers += 1;
            autoClickerCost += 5;
            updateAutoClicker();
            updateStats();
            $("#autoClicker").empty().text(autoClickerCost);
        }

    }},

    {itemName: "Auto Multiplier", initialCost: 100, ID: "autoMultiplier", effect: function(){
        if (shards >= autoMultiplierCost){
            shards -= autoMultiplierCost;
            numAutoMultiplier += 1;
            autoMultiplierCost += 30;
            updateAutoClicker();
            updateStats();
            $("#autoMultiplier").empty().text(autoMultiplierCost);
        }
    }},

    {itemName: "Atk Increase", initialCost: 30, ID: "atkIncrease", effect: function(){
        if (shards >= atkIncreaseCost){
            shards -= atkIncreaseCost;
            atk += 1;
            atkIncreaseCost += 15;
            //updateProwess();
            updateStats();
            $("#atkIncrease").empty().text(atkIncreaseCost);
        }
    }},

    {itemName: "Def Increase", initialCost: 50, ID: "defIncrease", effect: function(){
        if (shards >= defIncreaseCost){
            shards -= defIncreaseCost;
            def += 1;
            defIncreaseCost += 25;
            //updateProwess();
            updateStats();
            $("#defIncrease").empty().text(defIncreaseCost);
        }
    }},

    {itemName: "Health Increase", initialCost: 50, ID: "healthIncrease", effect: function(){
        if (shards >= healthIncreaseCost){
            shards -= healthIncreaseCost;
            maxHealth += 10;
            if (!inCombat){
                playerHealth = maxHealth;
            }
            updateHealthBar();
            healthIncreaseCost += 30;
            //updateProwess();
            $("#healthIncrease").empty().text(healthIncreaseCost);
        }
    }},

    {itemName: "Crit Rate Increase", initialCost: 100, ID: "critRateIncrease", effect: function(){
        if (shards >= critRateIncreaseCost){
            shards -= critRateIncreaseCost;
            critChance += 0.05;
            critRateIncreaseCost += 150;
            $("#critRateIncrease").empty().text(critRateIncreaseCost);
            //updateProwess();
            if (critChance >= 1){
                $('#critRateIncrease').prop('disabled', true);
            }
            updateStats();
        }
    }},

    {itemName: "Crit Damage Increase", initialCost: 200, ID: "critDamageIncrease", effect: function(){
        if (shards >= critDamageIncreaseCost){
            shards -= critDamageIncreaseCost;
            critDamage += 0.10;
            critDamageIncreaseCost += 100;
            //updateProwess();
            updateStats();
            $("#critDamageIncrease").empty().text(critDamageIncreaseCost);
        }
    }},
];

//hides things that need to be hidden on page load
$( () => {
    $("#uiButton").css("display", "none");
    $(".healthbar").css("display", "none");
});

$("#mainClick").on("click", () => {
    shards += numClickMutipliers;
});


//runs once when 
function showButton(){
    if (shards >= 5){
        $("#uiButtonText").text(uiArray[0].text);
        $("#uiButton").css("display", "block");
        $("#uiButton").text(uiArray[0].cost); 
        buttonHidden = false;
    }
}

$("#uiButton").on("click", () => {
    let cost = uiArray[uiProgress].cost;
    if (shards >= cost){
        
        //operations related to this increment
        uiArray[uiProgress].effect();
        shards -= cost;
        $("#feedText").text(uiArray[uiProgress].replyText + "\n");

        //updating text for next increment
        uiProgress += 1;
        let next = uiArray[uiProgress];
        if (next != null){
            $("#uiButtonText").text(uiArray[uiProgress].text);
            $("#uiButton").css("display", "block");
            $("#uiButton").text(uiArray[uiProgress].cost); 
        }else{
            $("#uiButtonText").css("display", "none");
            $("#uiButton").css("display", "none");
        }
    }
});

//update count ten times per second
const updateCount = setInterval(() => {
    $("#number").empty().text("Shards: " + shards);
    if (buttonHidden){
        showButton();
    }
}, 100);

function populateShop(item){
    //add button to shop
    let itemName = shopItems[item].itemName;
    let cost = shopItems[item].initialCost;
    let id = shopItems[item].ID;
    let newRow = `<tr><td><button type="button" id="${id}" cost=${cost}>${cost}</button>${itemName}</td></tr>`
    $("#shopTable").append(newRow);

    //add functionality to button
    $(`#${id}`).on("click", shopItems[item].effect);
}

function updateStats(){
    if (statsTabHidden){
        return;
    }
    
    $("#clickerThings").empty();
    $("#clickerThings").append(`<tr><td>Click Multiplier: ${numClickMutipliers}</td></tr>`);
    $("#clickerThings").append(`<tr><td>Auto Clickers: ${numAutoClickers}</td></tr>`);
    $("#clickerThings").append(`<tr><td>Auto Multiplier: ${numAutoMultiplier} (${(10/(numAutoMultiplier+1)).toFixed(2)} seconds)</td></tr>`);

    $("#combatStats").empty();
    $("#combatStats").append(`<tr><td>ATK: ${atk}</td></tr>`);
    $("#combatStats").append(`<tr><td>DEF: ${def}</td></tr>`);
    $("#combatStats").append(`<tr><td>CRIT Rate: ${Math.round(critChance * 100)}%</td></tr>`);
    $("#combatStats").append(`<tr><td>CRIT Damage: ${Math.round(critDamage * 100)}%</td></tr>`);
}