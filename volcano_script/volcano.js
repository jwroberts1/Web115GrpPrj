// ==========================================
// 1. ELEMENT REFERENCES
// ==========================================
const storyImage = document.getElementById("story-image");
const imageTooltip = document.getElementById("image-tooltip");
const p1 = document.getElementById("paragraph1");
const p2 = document.getElementById("paragraph2");
const p3 = document.getElementById("paragraph3");

const healthDisplay = document.getElementById("health-display");
const attemptsDisplay = document.getElementById("attempts-display");

const choice1Btn = document.getElementById("choice1-btn");
const choice2Btn = document.getElementById("choice2-btn");
const choice3Btn = document.getElementById("choice3-btn");

const inputContainer = document.getElementById("input-container");
const puzzleInput = document.getElementById("puzzle-input");
const submitInputBtn = document.getElementById("submit-input-btn");
const inputError = document.getElementById("input-error");

const timerDisplay = document.getElementById("timer-display");
const timerSeconds = document.getElementById("timer-seconds");

const saveBtn = document.getElementById("save-btn");
const loadBtn = document.getElementById("load-btn");
const reviewCluesBtn = document.getElementById("review-clues-btn");

const inventoryList = document.getElementById("inventory-list");
const adventureLog = document.getElementById("adventure-log");

// Tracks which text puzzle is active ("gate" or "command")
let currentPuzzleMode = "";

// QTE Timer variables
let qteInterval = null;
let qteActive = false;

// ==========================================
// 2. JAVASCRIPT CLASSES (3 Required Objects)
// ==========================================
class Item {
    constructor(name, description, clue) {
        this.name = name;
        this.description = description;
        this.clue = clue;
    }
}

class Scene {
    constructor(id, imageUrl, hint, text1, text2, text3) {
        this.id = id;
        this.imageUrl = imageUrl;
        this.hint = hint;
        this.text1 = text1;
        this.text2 = text2;
        this.text3 = text3;
    }
}

class Hero {
    constructor() {
        this.health = 100;
        this.attempts = 1;
        this.currentScene = "scene1";
        this.hasControlJewel = false;
        this.knowsLineage = false;
        this.inventory = [];
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) this.health = 0;
        healthDisplay.textContent = this.health;
    }

    addItem(item) {
        this.inventory.push(item);
        renderInventory();
    }
}

const player = new Hero();

// ==========================================
// 3. COOKIE TRACKER (Volcano Attempts)
// ==========================================
function trackAttemptsCookie() {
    let attempts = 1;
    const cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
        if (cookies[i].startsWith("volcanoAttempts=")) {
            const savedCount = parseInt(cookies[i].split("=")[1]);
            if (!isNaN(savedCount)) {
                attempts = savedCount + 1;
            }
        }
    }

    document.cookie = "volcanoAttempts=" + attempts + "; path=/; max-age=86400";
    player.attempts = attempts;
    attemptsDisplay.textContent = attempts;
}

// ==========================================
// 4. REUSABLE HELPER FUNCTIONS
// ==========================================
function updateImage(imageUrl) {
    storyImage.src = imageUrl;
}

function updateText(text1, text2, text3) {
    p1.textContent = text1;
    p2.textContent = text2;
    p3.textContent = text3;
}

function stopQTE() {
    if (qteInterval) {
        clearInterval(qteInterval);
        qteInterval = null;
    }
    qteActive = false;
    timerDisplay.classList.add("hidden");
}

function loadScene(sceneObj) {
    stopQTE();
    player.currentScene = sceneObj.id;
    updateImage(sceneObj.imageUrl);
    imageTooltip.textContent = sceneObj.hint;
    updateText(sceneObj.text1, sceneObj.text2, sceneObj.text3);

    // Reset image border to default Carolina Blue
    storyImage.style.borderColor = "#7BAFD4";

    // Hide puzzle input by default when changing scenes
    inputContainer.classList.add("hidden");
    inputError.textContent = "";
    puzzleInput.value = "";
    currentPuzzleMode = "";
}

function setButtons(btn1Text, btn1Action, btn2Text, btn2Action) {
    if (btn1Text) {
        choice1Btn.classList.remove("hidden");
        choice1Btn.textContent = btn1Text;
        choice1Btn.onclick = btn1Action;
    } else {
        choice1Btn.classList.add("hidden");
    }

    if (btn2Text) {
        choice2Btn.classList.remove("hidden");
        choice2Btn.textContent = btn2Text;
        choice2Btn.onclick = btn2Action;
    } else {
        choice2Btn.classList.add("hidden");
    }

    choice3Btn.classList.add("hidden");
}

function renderInventory() {
    inventoryList.innerHTML = "";
    for (let i = 0; i < player.inventory.length; i++) {
        const item = player.inventory[i];
        const li = document.createElement("li");
        li.innerHTML = `<strong>${item.name}</strong> - ${item.description}<br><em>Clue: ${item.clue}</em>`;
        inventoryList.appendChild(li);
    }
}

function addLogEntry(message) {
    const entry = document.createElement("p");
    entry.textContent = "• " + message;
    adventureLog.appendChild(entry);
}

// ==========================================
// 5. IMAGE HOVER TOOLTIP LISTENERS
// ==========================================
storyImage.addEventListener("mouseover", function () {
    imageTooltip.classList.remove("hidden");
});

storyImage.addEventListener("mouseout", function () {
    imageTooltip.classList.add("hidden");
});

// ==========================================
// 6. SCENES (ACTS 1 - 5 & ENDINGS)
// ==========================================
const scenes = {
    scene1: new Scene(
        "scene1",
        "volcano_images/DirkVolcano.jpg",
        "Hint: The ruins on the left look royal; the caverns below glow faintly.",
        "After weeks of traveling, our Hero has finally made it to the entrance of the volcano. His journey has been full of adventure, but that is a tale for another time.  ",
        "The heat from the volcano was oppressive and no one would have blamed Hero for turning back at this point.  But the only thing hotter than the volcano was his rage at the dragon for what he had lost.  He was determined to push forward. ",
        "Once inside the volcano, Hero was faced with another decision. Did he follow the path to the left that led to what looked like an Abandoned Royal Outpost, or did he descend further into the heart of the volcano and enter the Crystal Caverns?  The choice is yours!"
    ),
    scene2A: new Scene(
        "scene2A",
        "volcano_images/RoyalOutpost.jpg",
        "Hint: Something shiny is tucked under the royal banner.",
        "The outpost reminded Hero of home, he could see the Royal Crest and what looked like his brother’s initials in the visitor logs. But while it felt like home something about it felt off as well, Hero couldn’t quite put his finger on what it was. ",
        "The further into the outpost Hero went, the more he noticed that the royal guards had been here recently.  Why would the king and queen need him to undertake this task if they had already sent out the best the kingdom had to offer? The doubts began to consume Hero’s mind.  ",
        "When Hero was just about to turn back, he noticed in the distance a strange glowing object tucked under what appeared to be a royal banner placed on an ancient pedestal. "
    ),
    scene2B: new Scene(
        "scene2B",
        "volcano_images/caverns.jpg",
        "Hint: A leather-bound book lies near the crystals.",
        "Hero descends into the caverns and immediately notices it’s much cooler here.",
        "In the distance, Hero spots another campsite and it feels familiar in a way that can’t be explained.",
        "Through the exploration of this campsite, a journal is found, and it has our Hero’s family crest on it. How would this journal make it all the way here? What is inside?"
    ),
    scene3A: new Scene(
        "scene3A",
        "volcano_images/Orb.jpg",
        "Hint: This jewel seems linked to the dragon itself.",
        "Hero picked up the strange glowing orb. It looked smooth but felt incredibly rough to the touch.  It was like it was made from dragon scales.  It had a weird energy about it as well.  While Hero held it, it felt like seeing through the eyes of the dragon. ",
        "At that moment, it all made sense. Hero understood that the dragon hadn’t just decided to attack the town.  He was being controlled by someone using this jewel, and the only people who knew that the jewel even existed were the king and queen.",
        "At this moment, Hero’s heart dropped. Why would they ask this task, unless they never intended for Hero to make it back?  Hero had to know more, so with the jewel added to the inventory, Hero continued to the gates."
    ),
    scene3B: new Scene(
        "scene3B",
        "volcano_images/journal.jpg",
        "Hint: The handwriting reveals a hidden sibling.",
        "Hero opens the journal and begins to read.  The pages are filled with a hidden family secret.",
        "Hero has another bastard sibling. This sibling resented the family for not being recognized and had sought revenge.  The sibling was behind the entire thing.",
        "Hero adds the journal to the inventory and continues to the gates, now with a new understanding of what is at stake."
    ),
    scene4: new Scene(
        "scene4",
        "volcano_images/gates.jpg",
        "Hint: Etched faintly on the gate frame is the word 'Gizmo'.",
        "Massive Fiery Gates block the entrance to the Dragon's Lair. The gates are adorned with intricate carvings of dragons and royal symbols, and a faint glow emanates from the seams that seems to spell the word 'Gizmo'. The air is thick with heat and the smell of sulfur, making it difficult to breathe.",
        "A magical word-lock glows on the gate, while narrow sulfur vents run along the floor. The vents emit choking fumes, and the heat is intense. Hero can feel the dragon's presence beyond the gates, and the stakes are high.",
        "Will Hero solve the word-lock or crawl through the choking sulfur vents? The choice is yours!"
    ),
    scene4A: new Scene(
        "scene4A",
        "volcano_images/GateOpens.jpg",
        "Hint: You entered at full strength!",
        "The lock clicks and the Fiery Gates swing open smoothly. Hero proceeds through unharmed, ready for whatever waits ahead.",
        "Hero feels a surge of confidence stepping through the gates, ready to face the final challenge.",
        "The Dragon's Lair lies just beyond the archway. Hero can feel the heat and the weight of the adventure ahead."
    ),
    scene4B: new Scene(
        "scene4B",
        "volcano_images/sulfurvent.jpg",
        "Hint: The toxic fumes drained 25 health.",
        "Hero squeezes through the narrow sulfur vents to bypass the gate.",
        "The toxic fumes burn Hero's lungs, costing 25 Health!",
        "Coughing, Hero emerges on the other side near the Dragon's Lair."
    ),
    scene5: new Scene(
        "scene5",
        "volcano_images/DragonHoarding.jpg",
        "Hint: Your clues unlock a special path, or you can fight the dragon head-on.",
        "Hero steps into the molten cavern of the Dragon's Lair, the heat and weight of the adventure is overwhelming.",
        "The dragon stands and is alerted to Hero's presence, and a shadow moves nearby.",
        "How will Hero confront the dragon?"
    ),
    scene6A: new Scene(
        "scene6A",
        "volcano_images/DragonFreezes.jpg",
        "Hint: The ancient command word etched on the jewel is 'Little'.",
        "Hero raises the Mystic Control Jewel high into the air.",
        "The dragon freezes—the jewel demands the ancient command word to break the Royal Family's spell.",
        "Hero must say the ancient word carefully (you must type it). One mistake will be fatal!"
    ),
    scene6B: new Scene(
        "scene6B",
        "volcano_images/Brother.jpg",
        "Hint: Present the proof of your family lineage!",
        "A man steps from the shadows—the bastard sibling behind the attack.",
        "The Royal guards arrive at the archway because of the raven Hero sent, demanding proof of who orchestrated the betrayal.",
        "Hero must choose the right evidence from his inventory to expose them!"
    ),
    scene6C: new Scene(
        "scene6C",
        "volcano_images/DragonFight.jpg",
        "Hint: Hit the SPACEBAR before the timer hits zero!",
        "Hero draws his sword and leaps straight at the dragon!",
        "The beast rears back and unleashes a massive lunge toward Hero.",
        "DODGE NOW! Press SPACEBAR before the countdown runs out!"
    ),
    victory1: new Scene(
        "victory1",
        "volcano_images/KingDisgraced.jpg",
        "You uncovered the truth behind the Royal Family!",
        "Hero speaks the command word and shatters the dragon's mind-control spell.",
        "The truth is revealed—the Royal Family staged the attack.",
        "Hero's brother is avenged and the Royal Conspiracy is exposed!"
    ),
    death1: new Scene(
        "death1",
        "volcano_images/DragonInceneration.jpeg",
        "Hint: The ancient command word etched on the jewel is 'Little'.",
        "Hero shouts the wrong word, and the Mystic Control Jewel shatters.",
        "Enraged, the dragon unleashes a torrent of fire.",
        "GAME OVER — You were incinerated by the dragon."
    ),
    victory2: new Scene(
        "victory2",
        "volcano_images/BrotherArrested.jpg",
        "You exposed the family traitor!",
        "Hero presents the Torn Family Journal to the guards.",
        "The handwriting and crest prove the bastard sibling's guilt beyond a doubt.",
        "The traitor is arrested and justice is served for your brother!"
    ),
    death2: new Scene(
        "death2",
        "volcano_images/Murderer.jpg",
        "Tip: Make sure you present the Torn Family Journal!",
        "Hero pulls out the wrong item—the guards look confused.",
        "Seizing the distraction, the shadow figure vanishes and strikes from behind.",
        "GAME OVER — Backstabbed by brother."
    ),
    victory3: new Scene(
        "victory3",
        "volcano_images/dragonslayer.png",
        "Lightning reflexes!",
        "Hero rolls aside just in time as the dragon's claws smash the stone floor!",
        "Rising from your dodge, Hero drives the sword straight through the beast's mouth.",
        "The dragon falls, the jewels are reclaimed, and Hero's brother is avenged!"
    ),
    death3: new Scene(
        "death3",
        "volcano_images/DragonInceneration.jpeg",
        "Tip: Press SPACEBAR quickly when the red timer appears!",
        "Hero hesitates for a split second too long.",
        "Enraged, the dragon unleashes a torrent of fire.",
        "GAME OVER — You were incinerated by the dragon."
    )
};

// ==========================================
// 7. SCENE NAVIGATION FUNCTIONS
// ==========================================
function goToScene1() {
    loadScene(scenes.scene1);
    setButtons("Explore the Ruins", goToScene2A, "Descend Deeper", goToScene2B);
    addLogEntry("Entered the Volcano (Scene 1).");
}

function goToScene2A() {
    loadScene(scenes.scene2A);
    setButtons("Inspect the Pedestal", goToScene3A, null, null);
    addLogEntry("Explored the Abandoned Royal Outpost.");
}

function goToScene2B() {
    loadScene(scenes.scene2B);
    setButtons("Read the Torn Journal", goToScene3B, null, null);
    addLogEntry("Descended into the Hidden Crystal Caverns.");
}

function goToScene3A() {
    loadScene(scenes.scene3A);
    if (!player.hasControlJewel) {
        player.hasControlJewel = true;
        player.addItem(new Item(
            "Mystic Control Jewel",
            "Glows with royal dragon-binding magic.",
            "The ancient command word etched into the jewel is 'Little'. The King and Queen are behind the attack."
        ));
        addLogEntry("Found the Mystic Control Jewel!");
    }
    setButtons("Approach the Fiery Gates", goToScene4, null, null);
}

function goToScene3B() {
    loadScene(scenes.scene3B);
    if (!player.knowsLineage) {
        player.knowsLineage = true;
        player.addItem(new Item(
            "Torn Family Journal",
            "Reveals a secret about a bastard sibling.",
            "The handwriting and family crest prove your bastard sibling orchestrated the attack—present this to the guards."
        ));
        addLogEntry("Found the Torn Family Journal!");
    }
    setButtons("Approach the Fiery Gates", goToScene4, null, null);
}

function goToScene4() {
    loadScene(scenes.scene4);
    setButtons(
        "Solve the Lock (Text Input)", showGatePuzzle,
        "Crawl through Sulfur Vents (-25 HP)", goToScene4B
    );
    addLogEntry("Reached the Fiery Gates.");
}

function showGatePuzzle() {
    currentPuzzleMode = "gate";
    inputContainer.classList.remove("hidden");
    puzzleInput.focus();
}

function goToScene4A() {
    loadScene(scenes.scene4A);
    setButtons("Enter the Dragon's Lair", goToScene5, null, null);
    addLogEntry("Unlocked the Fiery Gates smoothly!");
}

function goToScene4B() {
    loadScene(scenes.scene4B);
    player.takeDamage(25);
    setButtons("Enter the Dragon's Lair", goToScene5, null, null);
    addLogEntry("Crawled through Sulfur Vents (-25 HP).");
}

function goToScene5() {
    loadScene(scenes.scene5);
    addLogEntry("Entered the Dragon's Lair (Scene 5).");

    // Branch based on State Flags + always allow Sword Combat (Finale 3)
    if (player.hasControlJewel) {
        setButtons("Speak the Command (Use Jewel)", goToScene6A, "Draw Your Sword (Combat)", goToScene6C);
    } else if (player.knowsLineage) {
        setButtons("Confront the Shadow Figure", goToScene6B, "Draw Your Sword (Combat)", goToScene6C);
    } else {
        setButtons("Draw Your Sword (Combat)", goToScene6C, null, null);
    }
}

// --- FINALE 1: ROYAL CONSPIRACY ---
function goToScene6A() {
    loadScene(scenes.scene6A);
    setButtons(null, null, null, null);
    currentPuzzleMode = "command";
    inputContainer.classList.remove("hidden");
    puzzleInput.focus();
    addLogEntry("Chose to use the Mystic Control Jewel.");
}

// --- FINALE 2: BASTARD SIBLING ---
function goToScene6B() {
    loadScene(scenes.scene6B);
    setButtons(
        "Present: Torn Family Journal", function () { showEnding(scenes.victory2, true); },
        "Present: Royal Summons Letter", function () { showEnding(scenes.death2, false); }
    );
    addLogEntry("Confronted the Shadow Figure.");
}

// --- FINALE 3: MONSTER HUNT (QTE TIMER) ---
function goToScene6C() {
    loadScene(scenes.scene6C);
    setButtons(null, null, null, null);
    addLogEntry("Drew your sword! QTE dodge started.");

    let timeLeft = 5;
    timerSeconds.textContent = timeLeft;
    timerDisplay.classList.remove("hidden");
    qteActive = true;

    qteInterval = setInterval(function () {
        timeLeft--;
        timerSeconds.textContent = timeLeft;

        if (timeLeft <= 0) {
            stopQTE();
            showEnding(scenes.death3, false);
        }
    }, 1000);
}

// --- ENDINGS (Modifies Element Style via JS) ---
function showEnding(endingScene, isVictory) {
    loadScene(endingScene);

    const endingTitles = {
        victory1: "Royal Family Conspiracy Discovered",
        death1: "Incinerated by the Dragon",
        victory2: "Traitorous Brother Discovered & Arrested",
        death2: "Backstabbed by Brother",
        victory3: "Dragon Slain",
        death3: "Incinerated by the Dragon (Failed to Dodge)"
    };

    const outcomeLabel = endingTitles[endingScene.id] || endingScene.id;

    // Dynamic inline style modification required by rubric
    if (isVictory) {
        storyImage.style.borderColor = "#4caf50";
        addLogEntry("VICTORY: " + outcomeLabel);
    } else {
        storyImage.style.borderColor = "#ff5252";
        player.takeDamage(100);
        addLogEntry("GAME OVER: " + outcomeLabel);
    }

    setButtons("Play Volcano Again", resetGame, null, null);
}

function resetGame() {
    player.health = 100;
    healthDisplay.textContent = 100;
    player.hasControlJewel = false;
    player.knowsLineage = false;
    player.inventory = [];
    renderInventory();
    adventureLog.innerHTML = "";
    goToScene1();
}

// ==========================================
// 8. KEYBOARD INPUT LISTENER (SPACEBAR QTE)
// ==========================================
document.addEventListener("keydown", function (event) {
    if (qteActive && event.code === "Space") {
        event.preventDefault(); // Prevents page from scrolling down
        stopQTE();
        showEnding(scenes.victory3, true);
    }
});

// ==========================================
// 9. TEXT INPUT VALIDATION (RegEx + Try/Catch)
// ==========================================
submitInputBtn.addEventListener("click", function () {
    try {
        const userAnswer = puzzleInput.value.trim();
        const lettersOnlyRegex = /^[a-zA-Z]+$/;

        if (userAnswer === "") {
            throw new Error("Please type an answer before submitting.");
        }

        if (!lettersOnlyRegex.test(userAnswer)) {
            throw new Error("Invalid format! Letters only—no numbers or symbols.");
        }

        if (currentPuzzleMode === "gate") {
            if (userAnswer.toLowerCase() === "gizmo") {
                inputError.textContent = "";
                goToScene4A();
            } else {
                inputError.textContent = "Wrong password! Hover over the image for a hint.";
            }
        } else if (currentPuzzleMode === "command") {
            if (userAnswer.toLowerCase() === "little") {
                showEnding(scenes.victory1, true);
            } else {
                showEnding(scenes.death1, false);
            }
        }
    } catch (error) {
        inputError.textContent = error.message;
    }
});

// ==========================================
// 10. REVIEW CLUES BUTTON (For Loop)
// ==========================================
reviewCluesBtn.addEventListener("click", function () {
    if (player.inventory.length === 0) {
        addLogEntry("Clue Review: You have not found any clues yet.");
        return;
    }

    for (let i = 0; i < player.inventory.length; i++) {
        const item = player.inventory[i];
        addLogEntry("Clue Review — " + item.name + ": " + item.clue);
    }
});

// ==========================================
// 11. JSON SAVE & LOAD (Multi-Slot + Redirect)
// ==========================================
saveBtn.addEventListener("click", function () {
    try {
        const raw = localStorage.getItem("heroQuestSaves");
        const saves = raw ? JSON.parse(raw) : [];

        const newSave = {
            id: Date.now(),
            date: new Date().toLocaleString(),
            health: player.health,
            attempts: player.attempts,
            currentScene: player.currentScene,
            hasControlJewel: player.hasControlJewel,
            knowsLineage: player.knowsLineage,
            inventory: player.inventory
        };

        saves.push(newSave);
        localStorage.setItem("heroQuestSaves", JSON.stringify(saves));
        addLogEntry("Game saved! Click 'Load Game' to manage saves.");
    } catch (error) {
        addLogEntry("Error saving game: " + error.message);
    }
});

loadBtn.addEventListener("click", function () {
    window.location.href = "saves.html";
});

function loadSavedGameById(saveId) {
    try {
        const raw = localStorage.getItem("heroQuestSaves");
        const saves = raw ? JSON.parse(raw) : [];
        const loadedData = saves.find(function (s) {
            return s.id === Number(saveId);
        });

        if (!loadedData) {
            throw new Error("Saved game not found.");
        }

        player.health = loadedData.health;
        player.attempts = loadedData.attempts;
        player.hasControlJewel = loadedData.hasControlJewel;
        player.knowsLineage = loadedData.knowsLineage;
        player.inventory = loadedData.inventory;

        healthDisplay.textContent = player.health;
        attemptsDisplay.textContent = player.attempts;
        // Keep cookie synced to the saved attempt count without incrementing
        document.cookie = "volcanoAttempts=" + player.attempts + "; path=/; max-age=86400";
        renderInventory();

        const sceneRouter = {
            scene1: goToScene1,
            scene2A: goToScene2A,
            scene2B: goToScene2B,
            scene3A: goToScene3A,
            scene3B: goToScene3B,
            scene4: goToScene4,
            scene4A: goToScene4A,
            scene4B: goToScene4B,
            scene5: goToScene5,
            scene6A: goToScene6A,
            scene6B: goToScene6B,
            scene6C: goToScene6C
        };

        if (sceneRouter[loadedData.currentScene]) {
            sceneRouter[loadedData.currentScene]();
            addLogEntry("Loaded save from " + loadedData.date + "!");
        } else {
            goToScene1();
        }
    } catch (error) {
        addLogEntry("Load failed: " + error.message);
        trackAttemptsCookie();
        goToScene1();
    }
}

// ==========================================
// 12. START GAME
// ==========================================
const pendingLoadId = localStorage.getItem("heroQuestLoadId");
if (pendingLoadId) {
    localStorage.removeItem("heroQuestLoadId");
    loadSavedGameById(pendingLoadId);
} else {
    trackAttemptsCookie();
    goToScene1();
}