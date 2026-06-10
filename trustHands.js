function drawTrustHands() {
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(36);
  text("Bare Hands", width / 2, 100);

  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Push Through",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Take a Rest",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
