function drawGrabLedge() {
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(36);
  text("The Ledge", width / 2, 100);

  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Climb Back Up",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Let Go",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
