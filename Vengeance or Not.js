let start = document.getElementById("start");

let progress1 = document.getElementById("progress1");

let answer = document.getElementById("answer");

let progress2 = document.getElementById("progress2");

start.innerHTML = "A terrifying dragon has wrecked your city! Will you swear vengeance?";

const yesBtn = document.getElementById("Vengeance");
yesBtn.addEventListener("click", function() {
    progress1.innerHTML = "You have sworn vengeance! <br> You march straight to the canyon before the volcano where the dragon lives! <br> ...Suddenly, a horde of goblins ambush you! <br> You must make the right choice to survive! <br> Type either 'bomb' or 'sword' to continue.";
    const submitBtn = document.getElementById("submit");
    submitBtn.addEventListener("click", function() {
        if (answer.value === "sword") {
            progress2.innerHTML = "You chose your sword, but you were still outmatched by the horde. <br> You are defeated in battle. <br> Game Over.";
        } else if (answer.value === "bomb") {
            progress2.innerHTML = "You chose the bomb, and it worked! <br> You defeated the horde of goblins and continue your journey to the dragon's lair in the volcano! <br> The dragon seems to be acting strange. <br> He's not attacking you. He's just sitting there, almost as if he's not concisous. <br> But that doesn't matter, you slay the dragon and avenge the people in your city! <br> The End...?";
        } else{
            progress2.innerHTML = "You didn't choose a valid option. <br> Please type either 'bomb' or 'sword' to continue.";
        }
})})


const noBtn = document.getElementById("NoVengeance");
noBtn.addEventListener("click", function() {
    progress1.innerHTML = "You have chosen not to swear vengeance. <br> You start doing some investigation.";

});