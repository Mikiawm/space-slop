import { teams, discovered, sequence } from "./simulation.js";
const paper = "#faf6ed",
  ink = "#24211d",
  orange = "#ff7138";
export const panels = {
  world: [538, 16, 315, 160],
  mission: [497, 231, 426, 385],
  crew: [217, 318, 226, 240],
  dna: [14, 94, 186, 184],
};
const blank = [
  [1028, 223, 105, 107],
  [1210, 63, 149, 140],
  [1015, 399, 243, 216],
  [1230, 690, 130, 100],
  [835, 662, 136, 135],
  [404, 664, 332, 105],
  [152, 698, 122, 66],
];
const wires = [
  [200, 208, 217, 411],
  [350, 558, 404, 720],
  [274, 731, 404, 747],
  [443, 430, 497, 401],
  [443, 499, 497, 522],
  [726, 176, 690, 231],
  [853, 101, 1028, 257],
  [923, 295, 1028, 281],
  [923, 307, 1028, 293],
  [1133, 268, 1210, 135],
  [1079, 330, 1060, 399],
  [1133, 312, 1258, 505],
  [1258, 565, 1295, 690],
  [971, 735, 1147, 615],
  [736, 710, 835, 710],
  [866, 616, 891, 662],
  [581, 616, 581, 664],
];

function cable(p, [x, y, a, b], i) {
  p.noFill();
  p.beginShape();
  for (let j = 0; j <= 80; j++) {
    const t = j / 80;
    const wave =
      Math.sin(t * Math.PI) *
      (i === 7 || i === 8 ? 0 : Math.min(25, Math.hypot(a - x, b - y) / 6));
    p.vertex(
      x + (a - x) * t + wave * Math.sin(19 * t),
      y + (b - y) * t + wave * Math.cos(16 * t),
    );
  }
  p.endShape();
}
function frame(p, [x, y, w, h]) {
  p.fill(paper);
  p.stroke(ink);
  p.strokeWeight(3);
  p.beginShape();
  for (const [a, b, c, d] of [
    [x, y, w, 0],
    [x + w, y, 0, h],
    [x + w, y + h, -w, 0],
    [x, y + h, 0, -h],
  ]) {
    for (let i = 0; i < 24; i++) {
      const n = Math.sin(a + b + i * 11) * 0.85;
      p.vertex(a + (c * i) / 24 + n, b + (d * i) / 24 + n);
    }
  }
  p.endShape(p.CLOSE);
}
function marker(p, x, y, angle, selected) {
  p.push();
  p.translate(x, y);
  p.rotate(angle);
  p.stroke(ink);
  p.strokeWeight(2.6);
  p.fill(selected ? orange : paper);
  p.triangle(14, 0, -10, -10, -10, 10);
  p.pop();
}
function point(t, i) {
  const a = t * Math.PI * 2;
  const r =
    1 +
    0.13 * Math.cos(5 * a + i) +
    0.09 * Math.sin(9 * a) +
    0.05 * Math.cos(15 * a);
  return [710 + 148 * r * Math.cos(a), 435 + 119 * r * Math.sin(a)];
}
function terrain(p, x, y, i) {
  p.stroke(ink);
  p.strokeWeight(1.7);
  p.noFill();
  for (let j = -1; j <= 1; j++) {
    const a = x + j * 13;
    if (i === 0) p.line(a, y + 4, a + 6, y - 3);
    if (i === 1) {
      p.line(a - 6, y + 6, a, y - 7);
      p.line(a, y - 7, a + 7, y + 6);
    }
    if (i === 2) p.arc(a, y + 4, 15, 12, Math.PI, 2 * Math.PI);
    if (i === 3) p.arc(a, y, 13, 9, 0, Math.PI);
  }
}
export function drawBoard(p, s) {
  p.background(paper);
  p.stroke(ink);
  p.strokeWeight(2);
  wires.forEach((v, i) => cable(p, v, i));
  [...blank, ...Object.values(panels)].forEach((v) => frame(p, v));
  p.strokeWeight(1.8);
  for (const [x, y, a, b] of wires) {
    p.fill(ink);
    p.circle(x, y, 6);
    p.circle(a, b, 6);
  }
  // Nieaktywne moduły ze szkicu
  p.noFill();
  for (let i = 0; i < 4; i++)
    p.rect(1046 + (i % 2) * 38, 242 + Math.floor(i / 2) * 37, 25, 25);
  p.rect(1240, 87, 87, 87);
  p.line(1240, 174, 1327, 87);
  for (let i = 0; i < 9; i++) p.line(1240 + i * 9, 87, 1240, 87 + i * 9);
  p.circle(1184, 526, 51);
  p.triangle(1060, 571, 1112, 579, 1098, 534);
  p.push();
  p.translate(1092, 466);
  p.rotate(0.56);
  p.rect(-13, -38, 26, 76);
  p.pop();
  for (let i = 0; i < 3; i++) p.rect(853 + i * 13, 678 + i * 9, 68, 85);
  for (let i = 0; i < 5; i++) {
    const x = 447 + 60 * i,
      y = [724, 692, 743, 711, 729][i];
    p.line(x, 769, x, y);
    p.quad(x, y - 11, x + 8, y, x, y + 11, x - 8, y);
    if (i % 2) p.fill(ink);
    else p.noFill();
    p.circle(
      1254 + (i % 3) * 39 + (i > 2 ? 16 : 0),
      718 + Math.floor(i / 3) * 40,
      13 + 4 * i,
    );
    p.noFill();
  }
  p.circle(186, 731, 26);
  p.fill(ink);
  p.circle(240, 731, 30);
  const label = (str, x, y, size = 18, color = ink) => {
    p.noStroke();
    p.fill(color);
    p.textSize(size);
    p.text(str, x, y);
  };
  // DNA
  const bits = sequence(s);
  for (let i = 0; i < 6; i++) {
    const x = 47 + i * 24;
    p.noFill();
    p.stroke(ink);
    p.strokeWeight(2);
    p.bezier(x, 155, x - 21, 187, x + 21, 207, x, 237);
    p.fill(bits[i] === "1" ? orange : paper);
    p.circle(x, 155, 12);
    p.circle(x, 237, 10);
  }
  label(s.upgraded ? "+25%" : "", 126, 134);
  // Stan drużyny
  const k = s.selected;
  s.crew.slice(3 * k, 3 * k + 3).forEach(({ name, hp }, i) => {
    const y = 389 + i * 41;
    label(name, 235, y);
    p.fill(ink);
    p.rect(293, y - 11, hp * 0.73, 8);
    label(hp + "%", 379, y, 15);
  });
  const patient = s.crew[9];
  label(
    patient.healing
      ? "Leczenie " + Math.floor(patient.hp) + "%"
      : patient.hp < 100
        ? "Uraz · Kai"
        : "Gotowy · Kai",
    236,
    535,
    18,
    patient.hp < 100 ? "#ae4015" : ink,
  );
  // Świat
  const n = discovered(s);
  for (let i = 0; i < 4; i++) {
    const x = 582 + 75 * i;
    if (i < n) terrain(p, x, 134, i);
    else label("?", x, 141);
    if (i < 3) {
      p.stroke(ink);
      p.line(x + 36, 72, x + 30, 106);
      p.line(x + 30, 106, x + 39, 158);
    }
  }
  teams.forEach((_, i) =>
    marker(
      p,
      567 + 75 * Math.min(3, Math.floor(s.progress[i] * 3)) + i * 17,
      82 + 8 * i,
      -1 + i,
      k === i,
    ),
  );
  // Trasa obserwowanej ekspedycji
  label(teams[k], 840, 262);
  p.stroke(ink);
  p.strokeWeight(2.5);
  p.noFill();
  p.beginShape();
  for (let i = 0; i < 480; i++) p.vertex(...point(i / 480, k));
  p.endShape(p.CLOSE);
  for (let i = 0; i < 12; i++) {
    p.fill(i === 0 ? orange : paper);
    p.circle(...point(i / 12, k), i === 0 ? 15 : 9);
  }
  terrain(p, 710, 435, Math.min(3, Math.floor(s.progress[k] * 3)));
  for (let i = 2; i >= 0; i--) {
    const t = s.progress[k] - i * 0.034;
    const [x, y] = point(t, k),
      [a, b] = point(t + 0.003, k);
    marker(p, x, y, Math.atan2(b - y, a - x), i === 0);
  }
}
