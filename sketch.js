let gameScreen = "start";

function setup() {
  createCanvas(600, 500);
  textFont("Georgia");
}

function draw() {
  background(20, 18, 28);

  if (gameScreen === "start") drawStartScreen();
  else if (gameScreen === "climbRope") drawClimbRope();
  else if (gameScreen === "fallDown") drawFallDown();
  else if (gameScreen === "useHammer") drawUseHammer();
  else if (gameScreen === "trustHands") drawTrustHands();
  else if (gameScreen === "embraceFall") drawEmbraceFall();
  else if (gameScreen === "grabLedge") drawGrabLedge();
  else if (gameScreen === "end1") drawEnd1();
  else if (gameScreen === "end2") drawEnd2();
  else if (gameScreen === "end3") drawEnd3();
  else if (gameScreen === "end4") drawEnd4();
  else if (gameScreen === "end5") drawEnd5();
  else if (gameScreen === "end6") drawEnd6();
  else if (gameScreen === "end7") drawEnd7();
  else if (gameScreen === "end8") drawEnd8();
}

function mousePressed() {
  if (gameScreen === "start") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "climbRope";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "fallDown";
  } else if (gameScreen === "climbRope") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "useHammer";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "trustHands";
  } else if (gameScreen === "fallDown") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "embraceFall";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "grabLedge";
  } else if (gameScreen === "useHammer") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "end1";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "end2";
  } else if (gameScreen === "trustHands") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "end3";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "end4";
  } else if (gameScreen === "embraceFall") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "end5";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "end6";
  } else if (gameScreen === "grabLedge") {
    if (isMouseOver(width / 2 - 110, 390, 200, 52)) gameScreen = "end7";
    if (isMouseOver(width / 2 + 110, 390, 200, 52)) gameScreen = "end8";
  }
}

// Helper: draw a button
function drawButton(x, y, w, h, label, hover) {
  rectMode(CENTER);
  fill(hover ? 220 : 50, hover ? 180 : 50, hover ? 80 : 80);
  noStroke();
  rect(x, y, w, h, 8);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  text(label, x, y);
  rectMode(CORNER);
}

// Helper: check mouse hover
function isMouseOver(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}

// Helper: draw narration text with word wrap
function drawNarration(txt) {
  fill(200);
  textAlign(CENTER, CENTER);
  textSize(15);
  textLeading(24);
  text(txt, width / 2, 260, 460, 200);
}
