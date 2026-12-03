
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
