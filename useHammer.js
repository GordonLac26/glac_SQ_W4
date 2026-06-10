function drawUseHammer() {
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(36);
  text("The Hammer Speaks", width / 2, 100);

  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Swing Forward",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Pull Back",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
