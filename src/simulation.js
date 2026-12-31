export const terrains = ["Równina", "Góry", "Pustynia", "Mokradła"];
export const teams = ["Alfa", "Beta", "Gamma"];
export const fragments = ["100100", "011000", "000011", "110001"];
export const target = "111100";

export function createState() {
  return {
    time: 0,
    paused: false,
    selected: 0,
    progress: [0, 0, 0],
    genes: [false, false, false, false],
    upgraded: false,
    crew: [
      "Ada",
      "Ivo",
      "Noa",
      "Jan",
      "Eli",
      "Leo",
      "Ina",
      "Max",
      "Ola",
      "Kai",
      "Uma",
    ].map((name, i) => ({
      name,
      team: Math.floor(i / 3),
      hp: i === 9 ? 38 : i === 10 ? 100 : 100 - i * 3,
      healing: false,
    })),
  };
}

export function sequence(state) {
  return Array.from(target, (_, i) =>
    fragments.some((row, j) => state.genes[j] && row[i] === "1") ? "1" : "0",
  ).join("");
}

export function advance(s, dt) {
  if (s.paused) return;
  s.time += dt;
  s.progress = s.progress.map(
    (v, i) => v + (dt * (s.upgraded ? 1.25 : 1)) / (34 + 5 * i),
  );
  for (const person of s.crew) {
    if (!person.healing) continue;
    person.hp = Math.min(100, person.hp + 4 * dt);
    if (person.hp === 100) person.healing = false;
  }
}

export function discovered(s) {
  return Math.min(4, 1 + Math.floor(Math.max(...s.progress) * 3));
}
