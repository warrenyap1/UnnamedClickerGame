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

let shopItems = [
    {name: "Auto clicker", initialCost: 10, owned: 0}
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
        if (count < uiArray[uiProgress+1].cost){
            $("#uiButton")[0].style.display = "none";
        }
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
    let name = shopItems[item].name;
    let cost = shopItems[item].initialCost;
    let newRow = `<tr><td><button type="button" cost=${cost}>${cost}</button>${name}</td></tr>`
    $("#shopTable").append(newRow);

    $("#feedText").text(uiArray[uiProgress].replyText + "\n")
}
