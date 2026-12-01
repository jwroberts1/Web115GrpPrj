let start = document.getElementById("start");

let progress1 = document.getElementById("progress1");

let answer = document.getElementById("answer");

let answer2 = document.getElementById("answer2");

let progress2 = document.getElementById("progress2");

let progress3 = document.getElementById("progress3");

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
    progress1.innerHTML = "You have chosen not to swear vengeance. <br> You start doing some investigation. <br> You find a scale from the dragon. <br> You know that if you use a certain material to submerge it in, you might be able to find a clue to why the dragon attacked your city. <br> You have two options: <br> Type either 'water' or 'fire' to continue.";
    const submitBtn = document.getElementById("submit");
    submitBtn.addEventListener("click", function() {
        if (answer.value === "water") {
            progress2.innerHTML = "You chose water, but nothing happend. <br> But water seemed like to only better option to submerge the scale in. <br> You give up and search for the dragon. <br> Game Over.";
        } else if (answer.value === "fire") {
            progress2.innerHTML = "You chose fire, and the smoke coming from the fire revealed an image! <br> You recognized it! It was the wizard who lives in the swamp nearby the village! <br> You enter the swamp... <br> Suddenly, the wizard casts a spell on you! <br> You can't break free unless you reach for your pocket and grab the the throw potion to break the spell! <br> But which pocket? <br> Type either 'left' or 'right' to continue.";
            const submitBtn2 = document.getElementById("submit2");
            submitBtn2.addEventListener("click", function() {
                if (answer2.value === "left") {
                    progress3.innerHTML = "You reached the wrong pocket. <br> The spell is too strong and you are trapped in the wizard's spell forever. <br> Game Over.";
                } else if (answer2.value === "right") {
                    progress3.innerHTML = "You reached for your right pocket and grabbed the throw potion! <br> You threw it and the wizard's defenses are now down! <br> You defeat the wizard and avenged the poeple in your town! <br> The End.";
                } else {
                    progress3.innerHTML = "You didn't choose a valid option. <br> Please type either 'left' or 'right' to continue.";
                }
            });
        } else {
            progress2.innerHTML = "You didn't choose a valid option. <br> Please type either 'water' or 'fire' to continue.";
        }
    });
});