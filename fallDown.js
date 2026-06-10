function drawFallDown() {
  fill(255, 255, 255);
  textAlign(CENTER);
  textSize(36);
  text("The Fall", width / 2, 100);

  drawButton(
    width / 2 - 110,
    390,
    200,
    52,
    "Embrace the Fall",
    isMouseOver(width / 2 - 110, 390, 200, 52),
  );
  drawButton(
    width / 2 + 110,
    390,
    200,
    52,
    "Grab the Ledge",
    isMouseOver(width / 2 + 110, 390, 200, 52),
  );
}
