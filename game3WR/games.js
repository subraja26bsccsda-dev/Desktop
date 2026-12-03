
// ===================================
// TORQUE TOWER - PHASE 1
// Project Setup and Game Resolution
// ===================================

// Get HTML Canvas
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game Resolution
const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;

// Game State
const game = {
    running: true,
    frame: 0,
    fps: 0
};

// Background
function drawBackground() {

    ctx.fillStyle = "#172338";

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    // Grid Lines
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;

    for (let x = 0; x < GAME_WIDTH; x += 50) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_HEIGHT);
        ctx.stroke();
    }

    for (let y = 0; y < GAME_HEIGHT; y += 50) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_WIDTH, y);
        ctx.stroke();
    }
}

// Draw Game Title
function drawTitle() {

    ctx.fillStyle = "#f5bd4f";
    ctx.font = "bold 32px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "TORQUE TOWER",
        GAME_WIDTH / 2,
        100
    );

    ctx.fillStyle = "#c4d0df";
    ctx.font = "18px Arial";

    ctx.fillText(
        "Master the Power of Rotation",
        GAME_WIDTH / 2,
        135
    );
}

// Draw Central Pivot
function drawPivot() {

    const pivotX = GAME_WIDTH / 2;
    const pivotY = 350;

    ctx.beginPath();

    ctx.arc(
        pivotX,
        pivotY,
        12,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#f5bd4f";
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Draw Initial Platform
function drawPlatform() {

    const platformX = 350;
    const platformY = 340;
    const platformWidth = 300;
    const platformHeight = 15;

    ctx.fillStyle = "#4b9be8";

    ctx.fillRect(
        platformX,
        platformY,
        platformWidth,
        platformHeight
    );

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.strokeRect(
        platformX,
        platformY,
        platformWidth,
        platformHeight
    );
}

// Draw HUD
function drawHUD() {

    ctx.textAlign = "left";
    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";

    ctx.fillText(
        "LEVEL: 1",
        25,
        35
    );

    ctx.fillText(
        "STATUS: PROJECT SETUP",
        25,
        60
    );
}

// Main Render Function
function render() {

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    drawBackground();
    drawTitle();
    drawPlatform();
    drawPivot();
    drawHUD();

    game.frame++;

    if (game.running) {
        requestAnimationFrame(render);
    }
}

// Start Game
function startGame() {

    console.log("Torque Tower Started!");

    render();
}

// Initialize
startGame();

// ======================================
// TORQUE TOWER - PHASE 2
// GAME INTERFACE AND MAIN MENU
// ======================================

// Screen Elements

const mainMenu = document.getElementById("mainMenu");
const levelScreen = document.getElementById("levelScreen");
const instructionScreen = document.getElementById("instructionScreen");
const gameScreen = document.getElementById("gameScreen");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game Settings

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;

let currentLevel = 1;
let gameStarted = false;

// Hide All Screens

function hideAllScreens() {

    mainMenu.classList.add("hidden");
    levelScreen.classList.add("hidden");
    instructionScreen.classList.add("hidden");
    gameScreen.classList.add("hidden");

}

// Show Main Menu

function showMainMenu() {

    hideAllScreens();

    mainMenu.classList.remove("hidden");

    gameStarted = false;

}

// Start Game

function startGame() {

    currentLevel = 1;

    launchLevel(currentLevel);

}

// Show Level Selection

function showLevelSelection() {

    hideAllScreens();

    levelScreen.classList.remove("hidden");

}

// Select Level

function selectLevel(level) {

    if (level >= 1 && level <= 4) {

        currentLevel = level;

        launchLevel(currentLevel);

    }

}

// Show Instructions

function showInstructions() {

    hideAllScreens();

    instructionScreen.classList.remove("hidden");

}

// Exit Game

function exitGame() {

    const confirmExit = confirm(
        "Do you want to leave Torque Tower?"
    );

    if (confirmExit) {

        showMainMenu();

    }

}

// Launch Selected Level

function launchLevel(level) {

    hideAllScreens();

    gameScreen.classList.remove("hidden");

    document.getElementById("levelTitle").textContent =
        "LEVEL " + level;

    gameStarted = true;

    drawGame();

}

// Draw Background

function drawBackground() {

    ctx.fillStyle = "#172338";

    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    ctx.strokeStyle = "rgba(255,255,255,0.06)";

    for (let x = 0; x < GAME_WIDTH; x += 50) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_HEIGHT);
        ctx.stroke();

    }

    for (let y = 0; y < GAME_HEIGHT; y += 50) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_WIDTH, y);
        ctx.stroke();

    }

}

// Draw Platform

function drawPlatform() {

    ctx.fillStyle = "#4b9be8";

    ctx.fillRect(350, 340, 300, 15);

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.strokeRect(350, 340, 300, 15);

}

// Draw Pivot

function drawPivot() {

    ctx.beginPath();

    ctx.arc(500, 347, 12, 0, Math.PI * 2);

    ctx.fillStyle = "#f5bd4f";

    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

}

// Draw HUD

function drawHUD() {

    ctx.fillStyle = "#ffffff";
    ctx.font = "18px Arial";
    ctx.textAlign = "left";

    ctx.fillText("LEVEL: " + currentLevel, 25, 35);

    ctx.fillText("STATUS: READY", 25, 65);

}

// Render Game

function drawGame() {

    if (!gameStarted) return;

    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    drawBackground();
    drawPlatform();
    drawPivot();
    drawHUD();

}

// Initialize Game

showMainMenu();

console.log("Torque Tower Phase 2 Loaded Successfully!");
