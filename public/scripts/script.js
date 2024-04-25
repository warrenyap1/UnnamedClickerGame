let count = 0;

let progress = 0;
let progressArray = [
    {text: "...", replyText: "...What?", cost: 10, effect: ""},
    {text: "There's nothing here?", replyText: "Sure there is. You've clicked that button at least twenty times now.", cost: 10, effect: ""},
    {text: "It's not very intersting...", cost: 10, replyText: "I mean, you seem to like it. You're up to thirty.", effect: "this"},
    {text: "Can I get something else?", cost: 10, replyText: "Fine, fine. How's this?", effect: "this"}
]

$( () => {
    $("#introProgressButton")[0].style.display = "none";
    $("#shopTab")[0].style.display = "none";
});

$("#mainClick").on("click", () => {
    count += 1;
    checkProgress();
});

function checkProgress(){
    if (count >= progressArray[progress].cost){
        let currProgress = progressArray[progress];
        $("#introProgressButton")[0].style.display = "block";
        $("#introProgressButton").text(`${currProgress.text}`);
    }
}

$("#introProgressButton").on("click", () => {
    let cost = progressArray[progress].cost;
    if (count >= cost){
        count -= cost;
        $("#devText").empty().text(progressArray[progress].replyText);
        $("#introProgressButton")[0].style.display = "none";
        progress += 1;
    }
});

const updateCount = setInterval(() => {
    $("#number").empty().text("Thingies: " + count);
}, 10);