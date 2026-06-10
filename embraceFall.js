function drawEmbraceFall() {
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(36);
  text("Let Go", width / 2, 100);

  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Tuck and Roll",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Spread Eagle",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
