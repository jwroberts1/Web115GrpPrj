const savesList = document.getElementById("saves-list");
const clearAllBtn = document.getElementById("clear-all-btn");

function getSaves() {
    try {
        const raw = localStorage.getItem("heroQuestSaves");
        return raw ? JSON.parse(raw) : [];
    } catch (error) {
        return [];
    }
}

function renderSaves() {
    const saves = getSaves();
    savesList.innerHTML = "";

    if (saves.length === 0) {
        savesList.innerHTML = "<p>No saved games found yet.</p>";
        return;
    }

    for (let i = 0; i < saves.length; i++) {
        const save = saves[i];
        const card = document.createElement("div");
        card.className = "panel";
        card.style.marginBottom = "12px";

        card.innerHTML = `
            <h3>Save #${i + 1} — ${save.date}</h3>
            <p><strong>Scene:</strong> ${save.currentScene} | <strong>Health:</strong> ${save.health} | <strong>Attempts:</strong> ${save.attempts}</p>
            <button class="small-btn" onclick="loadSave(${save.id})">Load Save</button>
            <button class="small-btn" onclick="deleteSave(${save.id})">Delete</button>
        `;

        savesList.appendChild(card);
    }
}

function loadSave(saveId) {
    // Flag this save ID so volcano.js loads it without incrementing attempts
    localStorage.setItem("heroQuestLoadId", saveId);
    window.location.href = "volcano.html";
}

function deleteSave(saveId) {
    const saves = getSaves().filter(function (s) {
        return s.id !== saveId;
    });
    localStorage.setItem("heroQuestSaves", JSON.stringify(saves));
    renderSaves();
}

clearAllBtn.addEventListener("click", function () {
    localStorage.removeItem("heroQuestSaves");
    renderSaves();
});

renderSaves();