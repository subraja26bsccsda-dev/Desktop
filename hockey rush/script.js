const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const GAME_WIDTH = 1000;
const GAME_HEIGHT = 600;
const BACKGROUND_COLOR = "#0a1931";

const RINK = {
  x: 40,
  y: 40,
  width: 920,
  height: 520,
  radius: 90
};

let lastTime = 0;

function drawRoundedRectPath(x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

function drawFaceoffCircle(cx, cy, radius, dotRadius) {
  ctx.strokeStyle = "#d62828";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#d62828";
  ctx.beginPath();
  ctx.arc(cx, cy, dotRadius, 0, Math.PI * 2);
  ctx.fill();
}

function drawGoal(goalLineX, isLeft) {
  const centerY = RINK.y + RINK.height / 2;
  const creaseRadius = 42;
  const goalWidth = 28;
  const goalHeight = 84;
  const goalY = centerY - goalHeight / 2;

  // Goal crease
  ctx.fillStyle = "rgba(59, 130, 246, 0.22)";
  ctx.strokeStyle = "#d62828";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (isLeft) {
    ctx.arc(goalLineX, centerY, creaseRadius, -Math.PI / 2, Math.PI / 2);
  } else {
    ctx.arc(goalLineX, centerY, creaseRadius, Math.PI / 2, (Math.PI * 3) / 2);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Goal net
  const netX = isLeft ? goalLineX - goalWidth : goalLineX;
  ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.5;
  ctx.fillRect(netX, goalY, goalWidth, goalHeight);
  ctx.strokeRect(netX, goalY, goalWidth, goalHeight);

  // Goalpost structure
  ctx.strokeStyle = "#d62828";
  ctx.lineWidth = 4;
  ctx.beginPath();
  if (isLeft) {
    ctx.moveTo(goalLineX, goalY);
    ctx.lineTo(goalLineX - goalWidth, goalY + 8);
    ctx.lineTo(goalLineX - goalWidth, goalY + goalHeight - 8);
    ctx.lineTo(goalLineX, goalY + goalHeight);
  } else {
    ctx.moveTo(goalLineX, goalY);
    ctx.lineTo(goalLineX + goalWidth, goalY + 8);
    ctx.lineTo(goalLineX + goalWidth, goalY + goalHeight - 8);
    ctx.lineTo(goalLineX, goalY + goalHeight);
  }
  ctx.stroke();
}

function drawRink() {
  const centerX = RINK.x + RINK.width / 2;
  const centerY = RINK.y + RINK.height / 2;
  const leftGoalLineX = RINK.x + 80;
  const rightGoalLineX = RINK.x + RINK.width - 80;
  const leftBlueLineX = RINK.x + RINK.width * 0.34;
  const rightBlueLineX = RINK.x + RINK.width * 0.66;

  // Light blue ice surface
  drawRoundedRectPath(RINK.x, RINK.y, RINK.width, RINK.height, RINK.radius);
  ctx.fillStyle = "#dff1ff";
  ctx.fill();

  // Clip all interior markings to the rink boundary
  ctx.save();
  drawRoundedRectPath(RINK.x, RINK.y, RINK.width, RINK.height, RINK.radius);
  ctx.clip();

  // Goal lines (red)
  ctx.strokeStyle = "#d62828";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(leftGoalLineX, RINK.y);
  ctx.lineTo(leftGoalLineX, RINK.y + RINK.height);
  ctx.moveTo(rightGoalLineX, RINK.y);
  ctx.lineTo(rightGoalLineX, RINK.y + RINK.height);
  ctx.stroke();

  // Blue zone lines
  ctx.strokeStyle = "#1d4ed8";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(leftBlueLineX, RINK.y);
  ctx.lineTo(leftBlueLineX, RINK.y + RINK.height);
  ctx.moveTo(rightBlueLineX, RINK.y);
  ctx.lineTo(rightBlueLineX, RINK.y + RINK.height);
  ctx.stroke();

  // Center red line
  ctx.strokeStyle = "#d62828";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(centerX, RINK.y);
  ctx.lineTo(centerX, RINK.y + RINK.height);
  ctx.stroke();

  // Center circle and faceoff dot
  ctx.strokeStyle = "#1d4ed8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(centerX, centerY, 65, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#1d4ed8";
  ctx.beginPath();
  ctx.arc(centerX, centerY, 7, 0, Math.PI * 2);
  ctx.fill();

  // Four end-zone faceoff circles
  const faceoffOffsetX = 125;
  const faceoffOffsetY = 120;
  drawFaceoffCircle(leftGoalLineX + faceoffOffsetX, centerY - faceoffOffsetY, 45, 5);
  drawFaceoffCircle(leftGoalLineX + faceoffOffsetX, centerY + faceoffOffsetY, 45, 5);
  drawFaceoffCircle(rightGoalLineX - faceoffOffsetX, centerY - faceoffOffsetY, 45, 5);
  drawFaceoffCircle(rightGoalLineX - faceoffOffsetX, centerY + faceoffOffsetY, 45, 5);

  // Goal areas and goalposts
  drawGoal(leftGoalLineX, true);
  drawGoal(rightGoalLineX, false);

  ctx.restore();

  // Rink boundary boards
  drawRoundedRectPath(RINK.x, RINK.y, RINK.width, RINK.height, RINK.radius);
  ctx.strokeStyle = "#1e3a6e";
  ctx.lineWidth = 6;
  ctx.stroke();
}

function update(deltaTime) {
  // Game state updates will go here
}

function render() {
  // Clear canvas with dark blue background
  ctx.fillStyle = BACKGROUND_COLOR;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  drawRink();
}

function gameLoop(timestamp) {
  const deltaTime = (timestamp - lastTime) / 1000;
  lastTime = timestamp;

  update(deltaTime);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
