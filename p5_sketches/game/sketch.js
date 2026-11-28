function setup() {
  createCanvas(400, 400);
  background(220);

  let btn = createButton('Click to play the game "Kill the Dragon"');
  btn.position(80, 180);
  btn.mousePressed(openLink);
}

function openLink() {
  // Opens in a new tab:
  window.open('https://editor.p5js.org/notdeafblind/full/7GqnGeyya', '_blank');

  // Or, to open in the same tab, use this instead:
  // window.location.href = 'https://p5js.org';
}