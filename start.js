function drawStartScreen() {
  // Title
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(52);
  textStyle(BOLD);
  text("Getting Over It", width / 2, 140);
  textStyle(NORMAL);

  // Subtitle
  fill(160);
  textSize(16);
  text("A adventure style game.", width / 2, 185);

  // Buttons
  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Climb the Rope",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Fall Down",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
