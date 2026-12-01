const start = document.getElementById("start");
const progress1 = document.getElementById("progress1");
const progress2 = document.getElementById("progress2");
const progress3 = document.getElementById("progress3");

const step1Input = document.getElementById("step1-input");
const step2Input = document.getElementById("step2-input");
const answer = document.getElementById("answer");
const answer2 = document.getElementById("answer2");

const yesBtn = document.getElementById("Vengeance");
const noBtn = document.getElementById("NoVengeance");
const submitBtn = document.getElementById("submit");
const submitBtn2 = document.getElementById("submit2");
const restartBtn = document.getElementById("restart-btn");

let currentPath = "";

start.innerHTML = "A terrifying dragon has wrecked your city! Will you swear vengeance?";

function resetProgress() {
    progress1.innerHTML = "";
    progress2.innerHTML = "";
    progress3.innerHTML = "";
    answer.value = "";
    answer2.value = "";
    step1Input.classList.add("hidden");
    step2Input.classList.add("hidden");
    restartBtn.classList.add("hidden");
}

yesBtn.addEventListener("click", function () {
    resetProgress();
    currentPath = "vengeance";
    progress1.innerHTML =
        "You have sworn vengeance! <br>" +
        "You march straight to the canyon before the volcano where the dragon lives! <br>" +
        "...Suddenly, a horde of goblins ambushes you! <br>" +
        "You must make the right choice to survive! <br>" +
        "Type either <strong>'bomb'</strong> or <strong>'sword'</strong> to continue.";
    step1Input.classList.remove("hidden");
    answer.focus();
});

noBtn.addEventListener("click", function () {
    resetProgress();
    currentPath = "noVengeance";
    progress1.innerHTML =
        "You have chosen not to swear vengeance. <br>" +
        "You start doing some investigation and find a scale from the dragon. <br>" +
        "You know that if you submerge it in a certain material, you might uncover a clue to why the dragon attacked your city. <br>" +
        "You have two options: <br>" +
        "Type either <strong>'water'</strong> or <strong>'fire'</strong> to continue.";
    step1Input.classList.remove("hidden");
    answer.focus();
});

submitBtn.addEventListener("click", function () {
    const choice = answer.value.trim().toLowerCase();
    progress3.innerHTML = "";
    step2Input.classList.add("hidden");

    if (currentPath === "vengeance") {
        if (choice === "sword") {
            progress2.innerHTML =
                "You chose your sword, but you were still outmatched by the horde. <br>" +
                "You are defeated in battle. <br><strong>Game Over.</strong>";
            restartBtn.classList.remove("hidden");
        } else if (choice === "bomb") {
            progress2.innerHTML =
                "You chose the bomb, and it worked! <br>" +
                "You defeated the horde of goblins and continue your journey to the dragon's lair in the volcano! <br>" +
                "The dragon seems to be acting strange. He's not attacking you—he's just sitting there, almost as if he's not conscious. <br>" +
                "But that doesn't matter; you slay the dragon and avenge the people in your city! <br>" +
                "<strong>The End...?</strong>";
            restartBtn.classList.remove("hidden");
        } else {
            progress2.innerHTML =
                "You didn't choose a valid option. <br>Please type either 'bomb' or 'sword' to continue.";
        }
    } else if (currentPath === "noVengeance") {
        if (choice === "water") {
            progress2.innerHTML =
                "You chose water, but nothing happened. <br>" +
                "Water seemed like the only logical option to submerge the scale in. You give up and search for the dragon. <br>" +
                "<strong>Game Over.</strong>";
            restartBtn.classList.remove("hidden");
        } else if (choice === "fire") {
            progress2.innerHTML =
                "You chose fire, and the smoke revealed an image! <br>" +
                "You recognized it—it was the wizard who lives in the swamp near the village! <br>" +
                "You enter the swamp... Suddenly, the wizard casts a spell on you! <br>" +
                "You can't break free unless you reach into your pocket and grab the throw potion to break the spell! <br>" +
                "But which pocket? Type either <strong>'left'</strong> or <strong>'right'</strong> to continue.";
            step2Input.classList.remove("hidden");
            answer2.focus();
        } else {
            progress2.innerHTML =
                "You didn't choose a valid option. <br>Please type either 'water' or 'fire' to continue.";
        }
    }
});

submitBtn2.addEventListener("click", function () {
    const pocket = answer2.value.trim().toLowerCase();

    if (pocket === "left") {
        progress3.innerHTML =
            "You reached into the wrong pocket. <br>" +
            "The spell is too strong and you are trapped in the wizard's spell forever. <br>" +
            "<strong>Game Over.</strong>";
        restartBtn.classList.remove("hidden");
    } else if (pocket === "right") {
        progress3.innerHTML =
            "You reached into your right pocket and grabbed the throw potion! <br>" +
            "You threw it and brought the wizard's defenses down! <br>" +
            "You defeat the wizard and avenge the people in your town! <br>" +
            "<strong>The End.</strong>";
        restartBtn.classList.remove("hidden");
    } else {
        progress3.innerHTML =
            "You didn't choose a valid option. <br>Please type either 'left' or 'right' to continue.";
    }
});

restartBtn.addEventListener("click", function () {
    currentPath = "";
    resetProgress();
});