let count = 0;
let inIntro = true;

let uiProgress = 0;
let uiArray = [
    {text: "UI Update", replyText: "", cost: 5, effect(){
        $("body").addClass("postFont");
        $("button").addClass("postFont");
    }},

    {text: "Is that all?", replyText: "Nope.", cost: 5, effect(){
        $("#clicker").addClass("borders");
        $("#mainFeed").addClass("borders");
        $("#shopTab").addClass("borders");
    }},
    {text: "What's that for?", cost: 5, replyText: "This.", effect(){
        $("#shopTitle").text("Shop");
        populateShop(0);
    }},
    
    //has an actual effect now
    {text: "Can I get something else?", cost: 10, replyText: "Fine, fine. How's this?", effect(){
        $("body").addClass("postFont");
    }}
];

//initial values for shop items

//stuff for autoClickers
let numAutoClickers = 0;
let numClickBoosters = 0;
let autoClickerInterval = setInterval(() => {}, null);
let autoClickerCost = 5;

//list of shop items
let shopItems = [
    {name: "Auto clicker", initialCost: 5, ID: "autoClicker", effect: function(){
        if (count >= autoClickerCost){
            count -= autoClickerCost;
            clearInterval(autoClickerInterval);
            numAutoClickers += 1;
            autoClickerInterval = setInterval(() => {
                count += numAutoClickers;
            }, 10000 / (numClickBoosters + 1));
            autoClickerCost += 5;
            $("#autoClicker").empty().text(autoClickerCost);
        }

    }}
];


$( () => {
    $("#uiButton")[0].style.display = "none";
});

$("#mainClick").on("click", () => {
    count += 1;
    if (inIntro){
        checkProgress();
    }
});

function checkProgress(){
    if (count >= uiArray[uiProgress].cost){
        let currProgress = uiArray[uiProgress];
        $("#uiButton")[0].style.display = "block";
        $("#uiButton").text(`${currProgress.text}`);
    }
}

$("#uiButton").on("click", () => {
    let cost = uiArray[uiProgress].cost;
    if (count >= cost){
        count -= cost;
        $("#feedText").text(uiArray[uiProgress].replyText + "\n")
        $("#uiButton")[0].style.display = "none";
        uiArray[uiProgress].effect();
        uiProgress += 1;
        if (uiProgress >= uiArray.length){
            inIntro = false;
        }
    }
});

//update count ten times per second
const updateCount = setInterval(() => {
    $("#number").empty().text("Thingies: " + count);
}, 100);

function populateShop(item){
    //add button to shop
    let name = shopItems[item].name;
    let cost = shopItems[item].initialCost;
    let id = shopItems[item].ID;
    let newRow = `<tr><td><button type="button" id="${id}" cost=${cost}>${cost}</button>${name}</td></tr>`
    $("#shopTable").append(newRow);

    //add functionality to button
    $(`#${id}`).on("click", shopItems[item].effect);
}
