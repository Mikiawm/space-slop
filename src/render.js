const paper = '#f7f1e8';
const ink = '#24211d';
const orange = '#ea6237';

export function drawLanding(p, time) {
  p.background(paper);
  p.push();
  p.scale(p.width / 1280, p.height / 720);
  p.stroke(ink);
  p.strokeWeight(3);
  p.fill(orange);
  p.circle(960, 194, 143);
  p.line(852, 224, 1070, 164);
  p.line(862, 228, 1076, 169);

  // Krajobraz
  p.noFill();
  p.bezier(0, 493, 240, 418, 380, 582, 735, 484);
  p.bezier(735, 484, 975, 421, 1010, 377, 1280, 445);
  p.strokeWeight(2);
  for (let i = 1; i < 38; i++) {
    const x = (i * 347) % 1260;
    const y = 543 + (i * 71) % 140;
    p.line(x, y, x + 5 + i % 13, y - 2);
  }
  for (const [x, y] of [[85, 235], [480, 134], [738, 256], [1140, 306]]) {
    p.line(x - 6, y, x + 6, y);
    p.line(x, y - 7, x, y + 7);
  }

  // Lądownik i pulsujące światło anteny
  p.strokeWeight(4);
  p.line(245, 427, 202, 474);
  p.line(341, 427, 378, 504);
  p.line(184, 472, 221, 477);
  p.line(360, 501, 397, 507);
  p.line(296, 322, 310, 252);
  p.fill(orange);
  p.circle(310, 252, 14 + 5 * Math.sin(time * 4));
  p.fill(paper);
  p.rect(207, 308, 177, 139, 75, 75, 18, 18);
  p.fill(orange);
  p.rect(207, 412, 177, 35, 4, 4, 18, 18);
  p.fill(ink);
  p.rect(248, 345, 96, 37, 20);

  // Astronauta
  p.translate(599, 512);
  p.line(-11, -32, -15, 0);
  p.line(10, -32, 16, 0);
  p.line(-15, 0, -6, 0);
  p.line(16, 0, 26, 0);
  p.translate(0, 2 * Math.sin(time * 2));
  p.fill(paper);
  p.rect(-34, -72, 22, 40, 6);
  p.fill(orange);
  p.ellipse(0, -51, 49, 64);
  p.noFill();
  p.bezier(-4, -62, 12, -56, 12, -48, 1, -42);
  p.fill(paper);
  p.circle(3, -96, 58);
  p.fill(ink);
  p.rect(0, -109, 35, 23, 12);
  p.stroke(paper);
  p.line(19, -103, 24, -103);
  p.pop();
}
