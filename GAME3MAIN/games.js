
/* =================================
   TORQUE TOWER
   PHASE 1 - PROJECT SETUP
================================= */

// Get Canvas Element

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Game Resolution

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

// Game State

const game = {
    running: true,
    frameCount: 0,
    backgroundColor: "#172554"
};

// Canvas Configuration

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;


/* =================================
   BACKGROUND RENDERING
================================= */

function drawBackground() {

    // Background

    ctx.fillStyle = game.backgroundColor;

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    // Grid Lines

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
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


/* =================================
   GAME TITLE
================================= */

function drawGameTitle() {

    ctx.fillStyle = "#f5b942";

    ctx.font = "bold 42px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "TORQUE TOWER",
        GAME_WIDTH / 2,
        100
    );

    ctx.fillStyle = "#ffffff";

    ctx.font = "20px Arial";

    ctx.fillText(
        "Master the Force. Control the Rotation.",
        GAME_WIDTH / 2,
        140
    );

}


/* =================================
   INITIAL GAME OBJECTS
================================= */

function drawTower() {

    // Ground

    ctx.fillStyle = "#475569";

    ctx.fillRect(
        100,
        610,
        1080,
        30
    );

    // Platform

    ctx.fillStyle = "#f5b942";

    ctx.fillRect(
        450,
        400,
        380,
        18
    );

    // Pivot Point

    ctx.fillStyle = "#ef4444";

    ctx.beginPath();

    ctx.arc(
        640,
        409,
        12,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Pivot Label

    ctx.fillStyle = "#ffffff";

    ctx.font = "16px Arial";

    ctx.textAlign = "center";

    ctx.fillText(
        "PIVOT",
        640,
        445
    );

}


/* =================================
   GAME INFORMATION
================================= */

function drawGameInfo() {

    ctx.fillStyle = "#ffffff";

    ctx.font = "18px Arial";

    ctx.textAlign = "left";

    ctx.fillText(
        "LEVEL: 1",
        40,
        50
    );

    ctx.textAlign = "right";

    ctx.fillText(
        "PHASE 1: INITIALIZATION",
        1240,
        50
    );

}


/* =================================
   RENDERING FUNCTION
================================= */

function render() {

    // Clear Previous Frame

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    // Draw Game Elements

    drawBackground();

    drawGameInfo();

    drawGameTitle();

    drawTower();

}


/* =================================
   GAME LOOP
================================= */

function gameLoop() {

    if (!game.running) {
        return;
    }

    game.frameCount++;

    render();

    requestAnimationFrame(gameLoop);

}


/* =================================
   START GAME
================================= */

function startGame() {

    console.log("Torque Tower Initialized!");

    console.log(
        "Game Resolution:",
        GAME_WIDTH,
        "x",
        GAME_HEIGHT
    );

    game.running = true;

    gameLoop();

}

// Initialize Game

startGame();

/* =====================================
   TORQUE TOWER
   PHASE 2 - MAIN MENU SYSTEM
===================================== */

// Canvas Setup

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;


// Game State

const game = {
    running: true,
    frameCount: 0,
    currentLevel: 1,
    currentScreen: "mainMenu"
};


// Menu Elements

const mainMenu = document.getElementById("mainMenu");
const levelMenu = document.getElementById("levelMenu");
const instructionsMenu = document.getElementById("instructionsMenu");
const gameScreen = document.getElementById("gameScreen");
const exitScreen = document.getElementById("exitScreen");

const allScreens = [
    mainMenu,
    levelMenu,
    instructionsMenu,
    gameScreen,
    exitScreen
];


// Screen Navigation

function showScreen(screenName) {

    allScreens.forEach(screen => {
        screen.classList.add("hidden");
    });

    const selectedScreen = document.getElementById(screenName);

    if (selectedScreen) {
        selectedScreen.classList.remove("hidden");
        game.currentScreen = screenName;
    }
}


// Main Menu Buttons

document.getElementById("playButton").addEventListener("click", () => {

    game.currentLevel = 1;

    document.getElementById("levelTitle").textContent = "LEVEL 1";

    showScreen("gameScreen");

});


document.getElementById("levelButton").addEventListener("click", () => {

    showScreen("levelMenu");

});


document.getElementById("instructionsButton").addEventListener("click", () => {

    showScreen("instructionsMenu");

});


document.getElementById("exitButton").addEventListener("click", () => {

    showScreen("exitScreen");

});


// Level Selection

document.querySelectorAll(".level-buttons button").forEach(button => {

    button.addEventListener("click", () => {

        if (button.disabled) return;

        game.currentLevel = Number(button.dataset.level);

        document.getElementById("levelTitle").textContent =
            "LEVEL " + game.currentLevel;

        showScreen("gameScreen");

    });

});


// Back Buttons

document.getElementById("levelBackButton").addEventListener("click", () => {
    showScreen("mainMenu");
});

document.getElementById("instructionsBackButton").addEventListener("click", () => {
    showScreen("mainMenu");
});

document.getElementById("gameBackButton").addEventListener("click", () => {
    showScreen("mainMenu");
});

document.getElementById("homeButton").addEventListener("click", () => {
    showScreen("mainMenu");
});


// Background Rendering

function drawBackground() {

    ctx.fillStyle = "#101d38";

    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Technical Grid

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= GAME_WIDTH; x += 50) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_HEIGHT);
        ctx.stroke();

    }

    for (let y = 0; y <= GAME_HEIGHT; y += 50) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_WIDTH, y);
        ctx.stroke();

    }

}


// Decorative Physics Platform

function drawPlatform() {

    // Ground

    ctx.fillStyle = "#475569";
    ctx.fillRect(100, 620, 1080, 25);

    // Platform

    ctx.fillStyle = "#f5b942";
    ctx.fillRect(430, 450, 420, 18);

    // Pivot

    ctx.beginPath();

    ctx.fillStyle = "#ef4444";

    ctx.arc(640, 459, 13, 0, Math.PI * 2);

    ctx.fill();

    // Tower Structure

    ctx.fillStyle = "#64748b";

    ctx.fillRect(600, 480, 80, 140);

    ctx.fillStyle = "#94a3b8";

    ctx.fillRect(560, 610, 160, 12);

}


// Decorative Force Arrows

function drawForceArrows() {

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 5;

    // Left Arrow

    ctx.beginPath();
    ctx.moveTo(400, 400);
    ctx.lineTo(400, 330);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(385, 350);
    ctx.lineTo(400, 330);
    ctx.lineTo(415, 350);
    ctx.stroke();

    // Right Arrow

    ctx.beginPath();
    ctx.moveTo(880, 400);
    ctx.lineTo(880, 330);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(865, 350);
    ctx.lineTo(880, 330);
    ctx.lineTo(895, 350);
    ctx.stroke();

}


// Game Rendering

function render() {

    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    drawBackground();

    drawPlatform();

    drawForceArrows();

}


// Game Loop

function gameLoop() {

    if (!game.running) return;

    game.frameCount++;

    render();

    requestAnimationFrame(gameLoop);

}


// Initialize Game

function startGame() {

    console.log("Torque Tower Started!");

    console.log("Phase 2 Main Menu Loaded!");

    console.log("Resolution: 1280 x 720");

    showScreen("mainMenu");

    gameLoop();

}

startGame();

/* =====================================
   TORQUE TOWER
   PHASE 3 - PLAYER CHARACTER
===================================== */

// CANVAS SETUP

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;


// GAME STATE

const game = {
    running: true,
    frameCount: 0,
    currentLevel: 1,
    currentScreen: "mainMenu"
};


// MENU ELEMENTS

const mainMenu = document.getElementById("mainMenu");
const levelMenu = document.getElementById("levelMenu");
const instructionsMenu = document.getElementById("instructionsMenu");
const gameScreen = document.getElementById("gameScreen");
const exitScreen = document.getElementById("exitScreen");

const allScreens = [
    mainMenu,
    levelMenu,
    instructionsMenu,
    gameScreen,
    exitScreen
];


// =====================================
// PLAYER OBJECT
// =====================================

const player = {
    x: 150,
    y: 0,

    width: 38,
    height: 55,

    speed: 5,
    velocityX: 0,
    velocityY: 0,

    gravity: 0.6,
    jumpPower: -13,

    grounded: false,
    facing: 1,

    animationFrame: 0,
    color: "#38bdf8"
};

const GROUND_Y = 620;


// KEYBOARD INPUT

const keys = {
    left: false,
    right: false,
    jump: false
};


// PLAYER RESET

function resetPlayer() {

    player.x = 150;
    player.y = GROUND_Y - player.height;

    player.velocityX = 0;
    player.velocityY = 0;

    player.grounded = true;
    player.facing = 1;

    player.animationFrame = 0;

    keys.left = false;
    keys.right = false;
    keys.jump = false;
}


// =====================================
// SCREEN NAVIGATION
// =====================================

function showScreen(screenName) {

    allScreens.forEach(screen => {
        screen.classList.add("hidden");
    });

    const selectedScreen = document.getElementById(screenName);

    if (selectedScreen) {

        selectedScreen.classList.remove("hidden");

        game.currentScreen = screenName;

    }

}


// MAIN MENU BUTTONS

document.getElementById("playButton").addEventListener("click", () => {

    game.currentLevel = 1;

    resetPlayer();

    document.getElementById("levelTitle").textContent = "LEVEL 1";

    showScreen("gameScreen");

});


document.getElementById("levelButton").addEventListener("click", () => {

    showScreen("levelMenu");

});


document.getElementById("instructionsButton").addEventListener("click", () => {

    showScreen("instructionsMenu");

});


document.getElementById("exitButton").addEventListener("click", () => {

    showScreen("exitScreen");

});


// LEVEL SELECTION

document.querySelectorAll(".level-buttons button").forEach(button => {

    button.addEventListener("click", () => {

        if (button.disabled) return;

        game.currentLevel = Number(button.dataset.level);

        resetPlayer();

        document.getElementById("levelTitle").textContent =
            "LEVEL " + game.currentLevel;

        showScreen("gameScreen");

    });

});


// BACK BUTTONS

document.getElementById("levelBackButton").addEventListener("click", () => {
    showScreen("mainMenu");
});

document.getElementById("instructionsBackButton").addEventListener("click", () => {
    showScreen("mainMenu");
});

document.getElementById("gameBackButton").addEventListener("click", () => {

    keys.left = false;
    keys.right = false;
    keys.jump = false;

    showScreen("mainMenu");

});

document.getElementById("homeButton").addEventListener("click", () => {
    showScreen("mainMenu");
});

document.getElementById("restartButton").addEventListener("click", () => {
    resetPlayer();
});


// =====================================
// KEYBOARD CONTROLS
// =====================================

window.addEventListener("keydown", (event) => {

    if (game.currentScreen !== "gameScreen") return;

    if (
        event.code === "ArrowLeft" ||
        event.code === "ArrowRight" ||
        event.code === "ArrowUp" ||
        event.code === "Space"
    ) {
        event.preventDefault();
    }

    if (
        event.code === "ArrowLeft" ||
        event.code === "KeyA"
    ) {
        keys.left = true;
    }

    if (
        event.code === "ArrowRight" ||
        event.code === "KeyD"
    ) {
        keys.right = true;
    }

    if (
        event.code === "Space" ||
        event.code === "ArrowUp" ||
        event.code === "KeyW"
    ) {
        keys.jump = true;
    }

});


window.addEventListener("keyup", (event) => {

    if (event.code === "ArrowLeft" || event.code === "KeyA") {
        keys.left = false;
    }

    if (event.code === "ArrowRight" || event.code === "KeyD") {
        keys.right = false;
    }

    if (
        event.code === "Space" ||
        event.code === "ArrowUp" ||
        event.code === "KeyW"
    ) {
        keys.jump = false;
    }

});


// =====================================
// PLAYER MOVEMENT
// =====================================

function updatePlayer() {

    if (game.currentScreen !== "gameScreen") return;

    // Horizontal Movement

    player.velocityX = 0;

    if (keys.left) {

        player.velocityX = -player.speed;

        player.facing = -1;

    }

    if (keys.right) {

        player.velocityX = player.speed;

        player.facing = 1;

    }

    player.x += player.velocityX;

    // Screen Boundary Detection

    if (player.x < 0) {
        player.x = 0;
    }

    if (player.x + player.width > GAME_WIDTH) {
        player.x = GAME_WIDTH - player.width;
    }

    // Jumping

    if (keys.jump && player.grounded) {

        player.velocityY = player.jumpPower;

        player.grounded = false;

    }

    // Gravity

    player.velocityY += player.gravity;

    // Vertical Movement

    player.y += player.velocityY;

    // Ground Collision

    if (player.y + player.height >= GROUND_Y) {

        player.y = GROUND_Y - player.height;

        player.velocityY = 0;

        player.grounded = true;

    } else {

        player.grounded = false;

    }

    // Animation

    if (player.velocityX !== 0 && player.grounded) {

        player.animationFrame += 0.2;

    } else {

        player.animationFrame = 0;

    }

}


// =====================================
// DRAW BACKGROUND
// =====================================

function drawBackground() {

    ctx.fillStyle = "#101d38";

    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Technical Grid

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;

    for (let x = 0; x <= GAME_WIDTH; x += 50) {

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_HEIGHT);
        ctx.stroke();

    }

    for (let y = 0; y <= GAME_HEIGHT; y += 50) {

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_WIDTH, y);
        ctx.stroke();

    }

}


// =====================================
// DRAW TOWER
// =====================================

function drawPlatform() {

    // Ground

    ctx.fillStyle = "#475569";

    ctx.fillRect(
        100,
        GROUND_Y,
        1080,
        25
    );

    // Platform

    ctx.fillStyle = "#f5b942";

    ctx.fillRect(
        430,
        450,
        420,
        18
    );

    // Pivot

    ctx.beginPath();

    ctx.fillStyle = "#ef4444";

    ctx.arc(
        640,
        459,
        13,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Tower Structure

    ctx.fillStyle = "#64748b";

    ctx.fillRect(
        600,
        480,
        80,
        140
    );

}


// =====================================
// DRAW PLAYER CHARACTER
// =====================================

function drawPlayer() {

    ctx.save();

    // Shadow

    ctx.fillStyle = "rgba(0,0,0,0.35)";

    ctx.beginPath();

    ctx.ellipse(
        player.x + player.width / 2,
        GROUND_Y + 3,
        23,
        6,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Head

    ctx.fillStyle = "#fbbf24";

    ctx.beginPath();

    ctx.arc(
        player.x + player.width / 2,
        player.y + 12,
        11,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Body

    ctx.fillStyle = player.color;

    ctx.fillRect(
        player.x + 8,
        player.y + 25,
        22,
        22
    );

    // Eyes

    ctx.fillStyle = "#111827";

    const eyeX = player.facing === 1 ? 4 : -4;

    ctx.beginPath();

    ctx.arc(
        player.x + 20 + eyeX,
        player.y + 10,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Legs Animation

    const legMovement = player.grounded
        ? Math.sin(player.animationFrame) * 5
        : 0;

    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";

    // Left Leg

    ctx.beginPath();

    ctx.moveTo(
        player.x + 13,
        player.y + 47
    );

    ctx.lineTo(
        player.x + 11 - legMovement,
        player.y + 55
    );

    ctx.stroke();

    // Right Leg

    ctx.beginPath();

    ctx.moveTo(
        player.x + 25,
        player.y + 47
    );

    ctx.lineTo(
        player.x + 27 + legMovement,
        player.y + 55
    );

    ctx.stroke();

    // Arms

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 5;

    ctx.beginPath();

    ctx.moveTo(player.x + 8, player.y + 29);
    ctx.lineTo(player.x + 1, player.y + 40);

    ctx.moveTo(player.x + 30, player.y + 29);
    ctx.lineTo(player.x + 37, player.y + 40);

    ctx.stroke();

    ctx.restore();

}


// =====================================
// DRAW GAME INFORMATION
// =====================================

function drawGameInfo() {

    if (game.currentScreen !== "gameScreen") return;

    ctx.fillStyle = "#ffffff";

    ctx.font = "18px Arial";

    ctx.textAlign = "left";

    ctx.fillText(
        "PLAYER MOVEMENT ACTIVE",
        40,
        690
    );

}


// =====================================
// RENDERING
// =====================================

function render() {

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    drawBackground();

    drawPlatform();

    drawPlayer();

    drawGameInfo();

}


// =====================================
// GAME LOOP
// =====================================

function gameLoop() {

    if (!game.running) return;

    game.frameCount++;

    updatePlayer();

    render();

    // Player Status

    const status = document.getElementById("playerStatus");

    if (status) {

        if (!player.grounded) {
            status.textContent = "Player Jumping";
        } else if (player.velocityX !== 0) {
            status.textContent = "Player Moving";
        } else {
            status.textContent = "Player Idle";
        }

    }

    requestAnimationFrame(gameLoop);

}


// =====================================
// INITIALIZE GAME
// =====================================

function startGame() {

    resetPlayer();

    console.log("Torque Tower Initialized!");

    console.log("Phase 3 Player System Loaded!");

    console.log("Resolution: 1280 x 720");

    showScreen("mainMenu");

    gameLoop();

}

startGame();
