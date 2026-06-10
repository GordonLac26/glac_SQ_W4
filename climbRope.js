function drawClimbRope() {
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(36);
  text("The Rope", width / 2, 100);

  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Use the Hammer",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Trust Your Hands",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
