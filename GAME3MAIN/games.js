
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

/* =========================================
   TORQUE TOWER
   PHASE 4 - PLATFORM CREATION SYSTEM
========================================= */

// CANVAS SETUP

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

const GROUND_Y = 620;


// =========================================
// GAME STATE
// =========================================

const game = {
    running: true,
    frameCount: 0,
    currentLevel: 1,
    currentScreen: "mainMenu"
};


// =========================================
// PLAYER OBJECT
// =========================================

const player = {
    x: 150,
    y: GROUND_Y - 55,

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


// =========================================
// PLATFORM CREATION SYSTEM
// =========================================

const platforms = [

    {
        id: 1,
        x: 640,
        y: 450,
        length: 420,
        thickness: 18,
        angle: 0,
        initialAngle: 0,
        angularVelocity: 0,
        selected: true,
        color: "#f5b942",
        minAngle: -0.45,
        maxAngle: 0.45
    },

    {
        id: 2,
        x: 1000,
        y: 300,
        length: 250,
        thickness: 18,
        angle: 0.15,
        initialAngle: 0.15,
        angularVelocity: 0,
        selected: false,
        color: "#38bdf8",
        minAngle: -0.45,
        maxAngle: 0.45
    }

];

let selectedPlatform = 0;

const ROTATION_SPEED = 0.012;


// =========================================
// KEYBOARD INPUT
// =========================================

const keys = {
    left: false,
    right: false,
    jump: false,
    clockwise: false,
    anticlockwise: false
};


// =========================================
// RESET FUNCTIONS
// =========================================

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


function resetPlatforms() {

    platforms.forEach(platform => {

        platform.angle = platform.initialAngle;

        platform.angularVelocity = 0;

    });

    selectedPlatform = 0;

    updatePlatformSelection();

}


function restartLevel() {

    resetPlayer();
    resetPlatforms();

}


// =========================================
// MENU NAVIGATION
// =========================================

const allScreens = [
    "mainMenu",
    "levelMenu",
    "instructionsMenu",
    "gameScreen",
    "exitScreen"
];


function showScreen(screenName) {

    allScreens.forEach(name => {

        document.getElementById(name)
            .classList.add("hidden");

    });

    document.getElementById(screenName)
        .classList.remove("hidden");

    game.currentScreen = screenName;

}


function startLevel(level) {

    game.currentLevel = level;

    document.getElementById("levelTitle").textContent =
        "LEVEL " + level;

    restartLevel();

    showScreen("gameScreen");

}


// MAIN MENU BUTTONS

document.getElementById("playButton")
    .addEventListener("click", () => {

        startLevel(1);

    });


document.getElementById("levelButton")
    .addEventListener("click", () => {

        showScreen("levelMenu");

    });


document.getElementById("instructionsButton")
    .addEventListener("click", () => {

        showScreen("instructionsMenu");

    });


document.getElementById("exitButton")
    .addEventListener("click", () => {

        showScreen("exitScreen");

    });


// LEVEL SELECTION

document.querySelectorAll(".level-buttons button")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (button.disabled) return;

            startLevel(Number(button.dataset.level));

        });

    });


// BACK BUTTONS

document.getElementById("levelBackButton")
    .addEventListener("click", () => {

        showScreen("mainMenu");

    });


document.getElementById("instructionsBackButton")
    .addEventListener("click", () => {

        showScreen("mainMenu");

    });


document.getElementById("gameBackButton")
    .addEventListener("click", () => {

        showScreen("mainMenu");

    });


document.getElementById("homeButton")
    .addEventListener("click", () => {

        showScreen("mainMenu");

    });


document.getElementById("restartButton")
    .addEventListener("click", () => {

        restartLevel();

    });


// =========================================
// PLATFORM SELECTION
// =========================================

function updatePlatformSelection() {

    platforms.forEach((platform, index) => {

        platform.selected = index === selectedPlatform;

    });

    const status = document.getElementById("platformStatus");

    if (status) {

        status.textContent =
            "Platform: " + (selectedPlatform + 1) + " Selected";

    }

}


// Press 1 or 2 to select a platform.


// =========================================
// KEYBOARD EVENTS
// =========================================

window.addEventListener("keydown", event => {

    if (game.currentScreen !== "gameScreen") return;

    if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "Space"]
            .includes(event.code)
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

    if (event.code === "KeyE") {
        keys.clockwise = true;
    }

    if (event.code === "KeyQ") {
        keys.anticlockwise = true;
    }

    if (event.code === "KeyR") {
        resetPlatforms();
    }

    if (event.code === "Digit1") {
        selectedPlatform = 0;
        updatePlatformSelection();
    }

    if (event.code === "Digit2") {
        selectedPlatform = 1;
        updatePlatformSelection();
    }

});


window.addEventListener("keyup", event => {

    if (
        event.code === "ArrowLeft" ||
        event.code === "KeyA"
    ) {
        keys.left = false;
    }

    if (
        event.code === "ArrowRight" ||
        event.code === "KeyD"
    ) {
        keys.right = false;
    }

    if (
        event.code === "Space" ||
        event.code === "ArrowUp" ||
        event.code === "KeyW"
    ) {
        keys.jump = false;
    }

    if (event.code === "KeyE") {
        keys.clockwise = false;
    }

    if (event.code === "KeyQ") {
        keys.anticlockwise = false;
    }

});


// =========================================
// PLATFORM GEOMETRY
// =========================================

function getPlatformEndpoints(platform) {

    const halfLength = platform.length / 2;

    const cos = Math.cos(platform.angle);
    const sin = Math.sin(platform.angle);

    return {

        left: {
            x: platform.x - halfLength * cos,
            y: platform.y - halfLength * sin
        },

        right: {
            x: platform.x + halfLength * cos,
            y: platform.y + halfLength * sin
        }

    };

}


// Find platform surface height at a given X position.

function getPlatformSurfaceY(platform, x) {

    const points = getPlatformEndpoints(platform);

    const dx = points.right.x - points.left.x;

    if (Math.abs(dx) < 0.001) return null;

    const t = (x - points.left.x) / dx;

    if (t < 0 || t > 1) return null;

    return points.left.y +
        t * (points.right.y - points.left.y);

}


// =========================================
// PLATFORM ROTATION
// =========================================

function updatePlatforms() {

    const platform = platforms[selectedPlatform];

    if (keys.clockwise) {

        platform.angle += ROTATION_SPEED;

    }

    if (keys.anticlockwise) {

        platform.angle -= ROTATION_SPEED;

    }

    // Rotation limits

    platform.angle = Math.max(
        platform.minAngle,
        Math.min(platform.maxAngle, platform.angle)
    );

    // Keep platform inside the screen.

    platforms.forEach(item => {

        const points = getPlatformEndpoints(item);

        if (
            points.left.x < 20 ||
            points.right.x > GAME_WIDTH - 20
        ) {

            item.angle = item.initialAngle;

        }

    });

}


// =========================================
// PLAYER MOVEMENT AND COLLISION
// =========================================

function updatePlayer() {

    if (game.currentScreen !== "gameScreen") return;

    const previousBottom = player.y + player.height;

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

    // Screen Boundaries

    player.x = Math.max(
        0,
        Math.min(GAME_WIDTH - player.width, player.x)
    );

    // Jumping

    if (keys.jump && player.grounded) {

        player.velocityY = player.jumpPower;

        player.grounded = false;

    }

    // Gravity

    player.velocityY += player.gravity;

    const previousY = player.y;

    player.y += player.velocityY;

    player.grounded = false;

    // Ground Collision

    if (
        player.velocityY >= 0 &&
        player.y + player.height >= GROUND_Y
    ) {

        player.y = GROUND_Y - player.height;

        player.velocityY = 0;

        player.grounded = true;

    }

    // Platform Collision

    if (player.velocityY >= 0) {

        const playerCenterX = player.x + player.width / 2;

        platforms.forEach(platform => {

            const surfaceY = getPlatformSurfaceY(
                platform,
                playerCenterX
            );

            if (surfaceY === null) return;

            const currentBottom = player.y + player.height;

            const crossedPlatform =
                previousBottom <= surfaceY + 8 &&
                currentBottom >= surfaceY - 2;

            if (
                crossedPlatform &&
                surfaceY < GROUND_Y &&
                player.y < surfaceY
            ) {

                player.y = surfaceY - player.height;

                player.velocityY = 0;

                player.grounded = true;

            }

        });

    }

    // Walking Animation

    if (player.velocityX !== 0 && player.grounded) {

        player.animationFrame += 0.2;

    } else {

        player.animationFrame = 0;

    }

}


// =========================================
// DRAW BACKGROUND
// =========================================

function drawBackground() {

    ctx.fillStyle = "#101d38";

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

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


// =========================================
// DRAW TOWER STRUCTURE
// =========================================

function drawTower() {

    ctx.fillStyle = "#475569";

    ctx.fillRect(
        100,
        GROUND_Y,
        1080,
        25
    );

    ctx.fillStyle = "#64748b";

    ctx.fillRect(
        600,
        470,
        80,
        150
    );

}


// =========================================
// DRAW ROTATING PLATFORMS
// =========================================

function drawPlatforms() {

    platforms.forEach(platform => {

        const points = getPlatformEndpoints(platform);

        ctx.save();

        // Platform Glow

        if (platform.selected) {

            ctx.shadowColor = platform.color;
            ctx.shadowBlur = 18;

        } else {

            ctx.shadowBlur = 0;

        }

        // Platform Body

        ctx.strokeStyle = platform.color;

        ctx.lineWidth = platform.thickness;
        ctx.lineCap = "round";

        ctx.beginPath();

        ctx.moveTo(
            points.left.x,
            points.left.y
        );

        ctx.lineTo(
            points.right.x,
            points.right.y
        );

        ctx.stroke();

        ctx.restore();

        // Pivot Point

        ctx.beginPath();

        ctx.fillStyle = "#ef4444";

        ctx.arc(
            platform.x,
            platform.y,
            13,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Pivot Center

        ctx.beginPath();

        ctx.fillStyle = "#ffffff";

        ctx.arc(
            platform.x,
            platform.y,
            5,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Platform Number

        ctx.fillStyle = "#ffffff";

        ctx.font = "15px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "P" + platform.id,
            platform.x,
            platform.y - 30
        );

        // Selected Indicator

        if (platform.selected) {

            ctx.fillStyle = "#f5b942";

            ctx.font = "bold 14px Arial";

            ctx.fillText(
                "SELECTED",
                platform.x,
                platform.y + 38
            );

        }

    });

}


// =========================================
// DRAW PLAYER CHARACTER
// =========================================

function drawPlayer() {

    ctx.save();

    // Shadow

    ctx.fillStyle = "rgba(0,0,0,0.3)";

    ctx.beginPath();

    ctx.ellipse(
        player.x + player.width / 2,
        player.y + player.height,
        20,
        5,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Head

    ctx.fillStyle = "#fbbf24";

    ctx.beginPath();

    ctx.arc(
        player.x + 19,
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

    const eyeOffset = player.facing === 1 ? 4 : -4;

    ctx.beginPath();

    ctx.arc(
        player.x + 20 + eyeOffset,
        player.y + 10,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Legs

    const movement = player.grounded
        ? Math.sin(player.animationFrame) * 5
        : 0;

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(player.x + 13, player.y + 47);

    ctx.lineTo(
        player.x + 11 - movement,
        player.y + 55
    );

    ctx.moveTo(player.x + 25, player.y + 47);

    ctx.lineTo(
        player.x + 27 + movement,
        player.y + 55
    );

    ctx.stroke();

    // Arms

    ctx.strokeStyle = player.color;
    ctx.lineWidth = 5;

    ctx.beginPath();

    ctx.moveTo(player.x + 8, player.y + 29);
    ctx.lineTo(player.x + 1, player.y + 40);

    ctx.moveTo(player.x + 30, player.y + 29);
    ctx.lineTo(player.x + 37, player.y + 40);

    ctx.stroke();

    ctx.restore();

}


// =========================================
// HUD INFORMATION
// =========================================

function updateHUD() {

    const status = document.getElementById("playerStatus");

    if (!status) return;

    if (!player.grounded) {

        status.textContent = "Player Jumping";

    } else if (player.velocityX !== 0) {

        status.textContent = "Player Moving";

    } else {

        status.textContent = "Player Idle";

    }

    updatePlatformSelection();

}


// =========================================
// RENDER GAME
// =========================================

function render() {

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    drawBackground();

    drawTower();

    drawPlatforms();

    drawPlayer();

}


// =========================================
// MAIN GAME LOOP
// =========================================

function gameLoop() {

    if (!game.running) return;

    game.frameCount++;

    updatePlatforms();

    updatePlayer();

    render();

    updateHUD();

    requestAnimationFrame(gameLoop);

}


// =========================================
// START GAME
// =========================================

function startGame() {

    resetPlayer();

    resetPlatforms();

    showScreen("mainMenu");

    console.log("Torque Tower Initialized!");

    console.log("Phase 4 Platform System Loaded!");

    console.log("Canvas: 1280 x 720");

    console.log("Platforms Created:", platforms.length);

    gameLoop();

}

startGame();

/* =========================================
   TORQUE TOWER
   PHASE 5 - TORQUE PHYSICS ENGINE
========================================= */

// 1. CANVAS SETUP

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;
const GROUND_Y = 620;

canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;


// 2. GAME STATE

const game = {
    running: true,
    frameCount: 0,
    currentLevel: 1,
    currentScreen: "mainMenu",
    lastTime: 0
};


// 3. PLAYER OBJECT

const player = {
    x: 150,
    y: GROUND_Y - 55,
    width: 38,
    height: 55,
    speed: 300,
    velocityX: 0,
    velocityY: 0,
    gravity: 1500,
    jumpPower: -600,
    grounded: false,
    facing: 1,
    animationFrame: 0,
    color: "#38bdf8"
};


// 4. PHYSICS SETTINGS

const physics = {
    forceMagnitude: 50,       // Newtons
    pixelsPerMeter: 100,
    gravity: 9.81,
    friction: 0.985,
    maxAngularSpeed: 2.0,
    manualRotationSpeed: 0.8
};


// 5. PLATFORM CREATION

const platforms = [

    {
        id: 1,
        x: 640,
        y: 450,
        length: 420,
        thickness: 18,
        mass: 10,
        angle: 0,
        initialAngle: 0,
        angularVelocity: 0,
        angularAcceleration: 0,
        torque: 0,
        selected: true,
        color: "#f5b942",
        minAngle: -0.45,
        maxAngle: 0.45
    },

    {
        id: 2,
        x: 1000,
        y: 300,
        length: 250,
        thickness: 18,
        mass: 7,
        angle: 0.15,
        initialAngle: 0.15,
        angularVelocity: 0,
        angularAcceleration: 0,
        torque: 0,
        selected: false,
        color: "#38bdf8",
        minAngle: -0.45,
        maxAngle: 0.45
    }

];

let selectedPlatform = 0;


// Last force calculation for HUD

let lastForce = 0;
let lastDistance = 0;
let lastTorque = 0;
let lastDirection = "None";


// 6. KEYBOARD INPUT

const keys = {
    left: false,
    right: false,
    jump: false,
    clockwise: false,
    anticlockwise: false
};


// =========================================
// 7. RESET FUNCTIONS
// =========================================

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


function resetPlatforms() {

    platforms.forEach(platform => {

        platform.angle = platform.initialAngle;
        platform.angularVelocity = 0;
        platform.angularAcceleration = 0;
        platform.torque = 0;

    });

    lastForce = 0;
    lastDistance = 0;
    lastTorque = 0;
    lastDirection = "None";

    updatePlatformSelection();
    updateHUD();

}


function restartLevel() {

    resetPlayer();
    resetPlatforms();

}


// =========================================
// 8. MENU NAVIGATION
// =========================================

const allScreens = [
    "mainMenu",
    "levelMenu",
    "instructionsMenu",
    "gameScreen",
    "exitScreen"
];


function showScreen(screenName) {

    allScreens.forEach(name => {

        document.getElementById(name)
            .classList.add("hidden");

    });

    document.getElementById(screenName)
        .classList.remove("hidden");

    game.currentScreen = screenName;

}


function startLevel(level) {

    game.currentLevel = level;

    document.getElementById("levelTitle").textContent =
        "LEVEL " + level;

    restartLevel();

    showScreen("gameScreen");

}


// Main menu events

document.getElementById("playButton")
    .addEventListener("click", () => startLevel(1));


document.getElementById("levelButton")
    .addEventListener("click", () => showScreen("levelMenu"));


document.getElementById("instructionsButton")
    .addEventListener("click", () => showScreen("instructionsMenu"));


document.getElementById("exitButton")
    .addEventListener("click", () => showScreen("exitScreen"));


// Level selection

document.querySelectorAll(".level-buttons button")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (button.disabled) return;

            startLevel(Number(button.dataset.level));

        });

    });


// Back buttons

document.getElementById("levelBackButton")
    .addEventListener("click", () => showScreen("mainMenu"));


document.getElementById("instructionsBackButton")
    .addEventListener("click", () => showScreen("mainMenu"));


document.getElementById("gameBackButton")
    .addEventListener("click", () => {

        resetPlayer();

        showScreen("mainMenu");

    });


document.getElementById("homeButton")
    .addEventListener("click", () => showScreen("mainMenu"));


document.getElementById("restartButton")
    .addEventListener("click", restartLevel);


// =========================================
// 9. PLATFORM SELECTION
// =========================================

function updatePlatformSelection() {

    platforms.forEach((platform, index) => {

        platform.selected = index === selectedPlatform;

    });

    const status = document.getElementById("platformStatus");

    if (status) {

        status.textContent =
            "Platform: " + (selectedPlatform + 1) + " Selected";

    }

}


// =========================================
// 10. KEYBOARD EVENTS
// =========================================

window.addEventListener("keydown", event => {

    if (game.currentScreen !== "gameScreen") return;

    if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "Space"]
            .includes(event.code)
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

    if (event.code === "KeyE") {
        keys.clockwise = true;
    }

    if (event.code === "KeyQ") {
        keys.anticlockwise = true;
    }

    if (event.code === "KeyR") {
        resetPlatforms();
    }

    if (event.code === "Digit1") {
        selectedPlatform = 0;
        updatePlatformSelection();
    }

    if (event.code === "Digit2") {
        selectedPlatform = 1;
        updatePlatformSelection();
    }

    // Apply force only once per key press

    if (!event.repeat && event.code === "KeyF") {
        applyForce("right");
    }

    if (!event.repeat && event.code === "KeyG") {
        applyForce("left");
    }

});


window.addEventListener("keyup", event => {

    if (
        event.code === "ArrowLeft" ||
        event.code === "KeyA"
    ) {
        keys.left = false;
    }

    if (
        event.code === "ArrowRight" ||
        event.code === "KeyD"
    ) {
        keys.right = false;
    }

    if (
        event.code === "Space" ||
        event.code === "ArrowUp" ||
        event.code === "KeyW"
    ) {
        keys.jump = false;
    }

    if (event.code === "KeyE") {
        keys.clockwise = false;
    }

    if (event.code === "KeyQ") {
        keys.anticlockwise = false;
    }

});


// =========================================
// 11. TORQUE CALCULATION
// =========================================

function calculateTorque(force, distance, direction) {

    // Torque = Force x Perpendicular Distance

    const magnitude = force * distance;

    // Positive = counterclockwise
    // Negative = clockwise

    return direction === "counterclockwise"
        ? magnitude
        : -magnitude;

}


// =========================================
// 12. APPLY FORCE
// =========================================

function applyForce(side) {

    const platform = platforms[selectedPlatform];

    const force = physics.forceMagnitude;

    // Distance from pivot to endpoint (metres)

    const distance =
        (platform.length / 2) / physics.pixelsPerMeter;

    // Force is applied vertically upward.
    // The force is perpendicular to the platform
    // at the selected endpoint in this example.

    const direction = side === "right"
        ? "counterclockwise"
        : "clockwise";

    // Calculate torque

    const torque = calculateTorque(
        force,
        distance,
        direction
    );

    // Moment of inertia of a uniform rod
    // about its centre pivot: I = mL² / 12

    const lengthMeters =
        platform.length / physics.pixelsPerMeter;

    const momentOfInertia =
        platform.mass * lengthMeters * lengthMeters / 12;

    // Angular acceleration = Torque / Inertia

    const angularAcceleration =
        Math.abs(torque) / momentOfInertia;

    // Convert physical acceleration into signed direction

    const signedAcceleration =
        direction === "counterclockwise"
            ? angularAcceleration
            : -angularAcceleration;

    // Update rotational speed

    platform.angularVelocity += signedAcceleration * 0.15;

    platform.angularVelocity = Math.max(
        -physics.maxAngularSpeed,
        Math.min(
            physics.maxAngularSpeed,
            platform.angularVelocity
        )
    );

    // Store HUD values

    lastForce = force;
    lastDistance = distance;
    lastTorque = torque;
    lastDirection = direction;

    updateHUD();

    console.log("FORCE APPLIED");
    console.log("Force:", force, "N");
    console.log("Distance:", distance.toFixed(2), "m");
    console.log("Torque:", torque.toFixed(2), "Nm");
    console.log("Inertia:", momentOfInertia.toFixed(3), "kg m²");
    console.log(
        "Angular Acceleration:",
        signedAcceleration.toFixed(2),
        "rad/s²"
    );

}


// =========================================
// 13. PLATFORM GEOMETRY
// =========================================

function getPlatformEndpoints(platform) {

    const halfLength = platform.length / 2;

    const cos = Math.cos(platform.angle);
    const sin = Math.sin(platform.angle);

    return {

        left: {
            x: platform.x - halfLength * cos,
            y: platform.y - halfLength * sin
        },

        right: {
            x: platform.x + halfLength * cos,
            y: platform.y + halfLength * sin
        }

    };

}


function getPlatformSurfaceY(platform, x) {

    const points = getPlatformEndpoints(platform);

    const dx = points.right.x - points.left.x;

    if (Math.abs(dx) < 0.001) return null;

    const t = (x - points.left.x) / dx;

    if (t < 0 || t > 1) return null;

    return points.left.y +
        t * (points.right.y - points.left.y);

}


// =========================================
// 14. PLATFORM ROTATION PHYSICS
// =========================================

function updatePlatforms(deltaTime) {

    platforms.forEach(platform => {

        // Manual rotation controls

        if (platform.selected && keys.clockwise) {

            platform.angularVelocity +=
                physics.manualRotationSpeed * deltaTime;

        }

        if (platform.selected && keys.anticlockwise) {

            platform.angularVelocity -=
                physics.manualRotationSpeed * deltaTime;

        }

        // Rotational friction

        platform.angularVelocity *= Math.pow(
            physics.friction,
            deltaTime * 60
        );

        // Angular movement

        platform.angle +=
            platform.angularVelocity * deltaTime;

        // Rotation limits

        if (platform.angle < platform.minAngle) {

            platform.angle = platform.minAngle;
            platform.angularVelocity = 0;

        }

        if (platform.angle > platform.maxAngle) {

            platform.angle = platform.maxAngle;
            platform.angularVelocity = 0;

        }

        // Screen boundary protection

        const points = getPlatformEndpoints(platform);

        if (
            points.left.x < 20 ||
            points.right.x > GAME_WIDTH - 20
        ) {

            platform.angle = platform.initialAngle;
            platform.angularVelocity = 0;

        }

    });

}


// =========================================
// 15. PLAYER MOVEMENT
// =========================================

function updatePlayer(deltaTime) {

    if (game.currentScreen !== "gameScreen") return;

    const previousBottom = player.y + player.height;

    player.velocityX = 0;

    if (keys.left) {

        player.velocityX = -player.speed;
        player.facing = -1;

    }

    if (keys.right) {

        player.velocityX = player.speed;
        player.facing = 1;

    }

    player.x += player.velocityX * deltaTime;

    player.x = Math.max(
        0,
        Math.min(GAME_WIDTH - player.width, player.x)
    );

    // Jump

    if (keys.jump && player.grounded) {

        player.velocityY = player.jumpPower;
        player.grounded = false;

    }

    // Gravity

    player.velocityY += physics.gravity * deltaTime;

    const previousY = player.y;

    player.y += player.velocityY * deltaTime;

    player.grounded = false;

    // Ground collision

    if (
        player.velocityY >= 0 &&
        player.y + player.height >= GROUND_Y
    ) {

        player.y = GROUND_Y - player.height;
        player.velocityY = 0;
        player.grounded = true;

    }

    // Platform collision

    if (player.velocityY >= 0) {

        const centerX = player.x + player.width / 2;

        let nearestLanding = null;

        platforms.forEach(platform => {

            const surfaceY = getPlatformSurfaceY(
                platform,
                centerX
            );

            if (surfaceY === null) return;

            const currentBottom = player.y + player.height;

            const crossed =
                previousBottom <= surfaceY + 5 &&
                currentBottom >= surfaceY - 2;

            if (
                crossed &&
                player.y < surfaceY &&
                surfaceY < GROUND_Y &&
                (
                    nearestLanding === null ||
                    surfaceY < nearestLanding
                )
            ) {

                nearestLanding = surfaceY;

            }

        });

        if (nearestLanding !== null) {

            player.y = nearestLanding - player.height;
            player.velocityY = 0;
            player.grounded = true;

        }

    }

    // Walking animation

    if (player.velocityX !== 0 && player.grounded) {

        player.animationFrame += deltaTime * 12;

    } else {

        player.animationFrame = 0;

    }

}


// =========================================
// 16. DRAW BACKGROUND
// =========================================

function drawBackground() {

    ctx.fillStyle = "#101d38";

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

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


// =========================================
// 17. DRAW TOWER
// =========================================

function drawTower() {

    ctx.fillStyle = "#475569";

    ctx.fillRect(
        100,
        GROUND_Y,
        1080,
        25
    );

    ctx.fillStyle = "#64748b";

    ctx.fillRect(
        600,
        470,
        80,
        150
    );

}


// =========================================
// 18. DRAW PLATFORMS
// =========================================

function drawPlatforms() {

    platforms.forEach(platform => {

        const points = getPlatformEndpoints(platform);

        ctx.save();

        if (platform.selected) {

            ctx.shadowColor = platform.color;
            ctx.shadowBlur = 18;

        }

        ctx.strokeStyle = platform.color;
        ctx.lineWidth = platform.thickness;
        ctx.lineCap = "round";

        ctx.beginPath();

        ctx.moveTo(
            points.left.x,
            points.left.y
        );

        ctx.lineTo(
            points.right.x,
            points.right.y
        );

        ctx.stroke();

        ctx.restore();

        // Pivot

        ctx.beginPath();

        ctx.fillStyle = "#ef4444";

        ctx.arc(
            platform.x,
            platform.y,
            13,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.beginPath();

        ctx.fillStyle = "#ffffff";

        ctx.arc(
            platform.x,
            platform.y,
            5,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Platform number

        ctx.fillStyle = "#ffffff";
        ctx.font = "15px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            "P" + platform.id,
            platform.x,
            platform.y - 30
        );

        if (platform.selected) {

            ctx.fillStyle = "#f5b942";
            ctx.font = "bold 14px Arial";

            ctx.fillText(
                "SELECTED",
                platform.x,
                platform.y + 38
            );

        }

        // Angular velocity indicator

        if (Math.abs(platform.angularVelocity) > 0.01) {

            ctx.fillStyle = "#38bdf8";
            ctx.font = "12px Arial";

            ctx.fillText(
                platform.angularVelocity.toFixed(2) + " rad/s",
                platform.x,
                platform.y + 55
            );

        }

    });

}


// =========================================
// 19. DRAW PLAYER
// =========================================

function drawPlayer() {

    ctx.save();

    // Shadow

    ctx.fillStyle = "rgba(0,0,0,0.3)";

    ctx.beginPath();

    ctx.ellipse(
        player.x + player.width / 2,
        player.y + player.height,
        20,
        5,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Head

    ctx.fillStyle = "#fbbf24";

    ctx.beginPath();

    ctx.arc(
        player.x + 19,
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

    const eyeOffset = player.facing === 1 ? 4 : -4;

    ctx.beginPath();

    ctx.arc(
        player.x + 20 + eyeOffset,
        player.y + 10,
        2,
        0,
        Math.PI * 2
    );

    ctx.fill();

    // Legs

    const movement = player.grounded
        ? Math.sin(player.animationFrame) * 5
        : 0;

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";

    ctx.beginPath();

    ctx.moveTo(player.x + 13, player.y + 47);

    ctx.lineTo(
        player.x + 11 - movement,
        player.y + 55
    );

    ctx.moveTo(player.x + 25, player.y + 47);

    ctx.lineTo(
        player.x + 27 + movement,
        player.y + 55
    );

    ctx.stroke();

    // Arms

    ctx.strokeStyle = player.color;
    ctx.lineWidth = 5;

    ctx.beginPath();

    ctx.moveTo(player.x + 8, player.y + 29);
    ctx.lineTo(player.x + 1, player.y + 40);

    ctx.moveTo(player.x + 30, player.y + 29);
    ctx.lineTo(player.x + 37, player.y + 40);

    ctx.stroke();

    ctx.restore();

}


// =========================================
// 20. UPDATE HUD
// =========================================

function updateHUD() {

    const playerStatus =
        document.getElementById("playerStatus");

    if (playerStatus) {

        if (!player.grounded) {

            playerStatus.textContent = "Player Jumping";

        } else if (player.velocityX !== 0) {

            playerStatus.textContent = "Player Moving";

        } else {

            playerStatus.textContent = "Player Idle";

        }

    }

    const platform = platforms[selectedPlatform];

    document.getElementById("forceValue").textContent =
        "Force: " + lastForce.toFixed(1) + " N";

    document.getElementById("distanceValue").textContent =
        "Distance: " + lastDistance.toFixed(2) + " m";

    document.getElementById("torqueValue").textContent =
        "Torque: " + Math.abs(lastTorque).toFixed(2) + " Nm";

    document.getElementById("directionValue").textContent =
        "Direction: " + lastDirection;

    document.getElementById("velocityValue").textContent =
        "Angular Velocity: " +
        platform.angularVelocity.toFixed(2) + " rad/s";

    updatePlatformSelection();

}


// =========================================
// 21. RENDER GAME
// =========================================

function render() {

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    drawBackground();

    drawTower();

    drawPlatforms();

    drawPlayer();

}


// =========================================
// 22. GAME LOOP
// =========================================

function gameLoop(timestamp) {

    if (!game.running) return;

    let deltaTime = 0;

    if (game.lastTime !== 0) {

        deltaTime = Math.min(
            (timestamp - game.lastTime) / 1000,
            0.033
        );

    }

    game.lastTime = timestamp;

    game.frameCount++;

    updatePlatforms(deltaTime);

    updatePlayer(deltaTime);

    render();

    updateHUD();

    requestAnimationFrame(gameLoop);

}


// =========================================
// 23. INITIALIZE GAME
// =========================================

function startGame() {

    resetPlayer();

    resetPlatforms();

    showScreen("mainMenu");

    console.log("Torque Tower Initialized!");

    console.log("Phase 5 Torque Physics Engine Loaded!");

    console.log("Game Resolution: 1280 x 720");

    console.log("Force: 50 Newtons");

    console.log("Torque calculation system ready.");

    gameLoop();

}

startGame();
// =====================================
// PHASE 6 - FORCE APPLICATION CONTROLS
// =====================================

let selectedForcePoint = null;

// HTML elements
const forceStrengthInput =
    document.getElementById("forceStrength");

const forceValueDisplay =
    document.getElementById("forceValue");

const forceDirectionInput =
    document.getElementById("forceDirection");

const forcePointStatus =
    document.getElementById("forcePointStatus");

const applyForceButton =
    document.getElementById("applyForceButton");

const phase6Canvas =
    document.getElementById("gameCanvas");


// Display selected force strength
forceStrengthInput.addEventListener("input", function () {
    forceValueDisplay.textContent = this.value;
});


// Get the currently selected platform
function getPhase6SelectedPlatform() {
    if (typeof selectedPlatform === "number") {
        return platforms[selectedPlatform] || null;
    }

    if (selectedPlatform && typeof selectedPlatform === "object") {
        return selectedPlatform;
    }

    return platforms.find(platform => platform.selected) || null;
}


// Find the closest point on a platform
function findForcePoint(platform, mouseX, mouseY) {

    const halfLength = platform.length / 2;

    const cos = Math.cos(platform.angle);
    const sin = Math.sin(platform.angle);

    const startX = platform.x - halfLength * cos;
    const startY = platform.y - halfLength * sin;

    const endX = platform.x + halfLength * cos;
    const endY = platform.y + halfLength * sin;

    const dx = endX - startX;
    const dy = endY - startY;

    const lengthSquared = dx * dx + dy * dy;

    let t = (
        (mouseX - startX) * dx +
        (mouseY - startY) * dy
    ) / lengthSquared;

    // Keep the force point on the platform
    t = Math.max(0, Math.min(1, t));

    return {
        x: startX + t * dx,
        y: startY + t * dy
    };
}


// Select a force application point using the mouse
phase6Canvas.addEventListener("click", function (event) {

    const rect = phase6Canvas.getBoundingClientRect();

    const mouseX =
        (event.clientX - rect.left) *
        (phase6Canvas.width / rect.width);

    const mouseY =
        (event.clientY - rect.top) *
        (phase6Canvas.height / rect.height);

    const platform = getPhase6SelectedPlatform();

    if (!platform) {
        forcePointStatus.textContent =
            "Select a platform first.";
        return;
    }

    const point = findForcePoint(
        platform,
        mouseX,
        mouseY
    );

    const distance = Math.hypot(
        mouseX - point.x,
        mouseY - point.y
    );

    // Only accept clicks close to the platform
    if (distance > 30) {
        forcePointStatus.textContent =
            "Click directly on the selected platform.";
        return;
    }

    selectedForcePoint = {
        x: point.x,
        y: point.y
    };

    forcePointStatus.textContent =
        "Force point selected: (" +
        Math.round(point.x) + ", " +
        Math.round(point.y) + ")";
});


// Apply force at the selected point
function applySelectedForce() {

    const platform = getPhase6SelectedPlatform();

    if (!platform) {
        forcePointStatus.textContent =
            "Please select a platform.";
        return;
    }

    if (!selectedForcePoint) {
        forcePointStatus.textContent =
            "Please click a point on the platform first.";
        return;
    }

    const force = Number(forceStrengthInput.value);

    const direction = forceDirectionInput.value;

    // Distance from platform centre to force point
    const dx =
        selectedForcePoint.x - platform.x;

    const dy =
        selectedForcePoint.y - platform.y;

    const distancePixels = Math.hypot(dx, dy);

    const distanceMeters =
        distancePixels / physics.pixelsPerMeter;

    // Moment of inertia of a uniform platform
    const lengthMeters =
        platform.length / physics.pixelsPerMeter;

    const inertia =
        platform.mass *
        lengthMeters *
        lengthMeters / 12;

    // Torque = Force x perpendicular distance
    const torque = force * distanceMeters;

    // Angular acceleration = Torque / Inertia
    const angularAcceleration = torque / inertia;

    // Canvas uses positive angles for clockwise rotation
    const signedAcceleration =
        direction === "counterclockwise"
            ? -angularAcceleration
            : angularAcceleration;

    // Apply a short force impulse
    platform.angularVelocity +=
        signedAcceleration * 0.15;

    // Limit angular speed
    platform.angularVelocity = Math.max(
        -physics.maxAngularSpeed,
        Math.min(
            physics.maxAngularSpeed,
            platform.angularVelocity
        )
    );

    forcePointStatus.textContent =
        "Force applied! Torque: " +
        torque.toFixed(2) + " Nm";
}


// Apply Force button
applyForceButton.addEventListener(
    "click",
    applySelectedForce
);
// Phase 6: Show selected force point
if (selectedForcePoint) {

    ctx.save();

    // Gold force point indicator
    ctx.beginPath();

    ctx.arc(
        selectedForcePoint.x,
        selectedForcePoint.y,
        9,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#ffcc33";
    ctx.fill();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Force direction indicator
    ctx.beginPath();

    ctx.moveTo(
        selectedForcePoint.x,
        selectedForcePoint.y
    );

    const direction =
        forceDirectionInput.value;

    const arrowDirection =
        direction === "clockwise" ? 1 : -1;

    ctx.lineTo(
        selectedForcePoint.x + 35,
        selectedForcePoint.y + arrowDirection * 25
    );

    ctx.strokeStyle = "#00ffcc";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
}