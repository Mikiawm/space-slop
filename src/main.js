import {
  createState,
  advance,
  terrains,
  teams,
  discovered,
  fragments,
  target,
  sequence,
} from "./simulation.js";
import { drawBoard, panels } from "./render.js";

const s = createState();
const $ = (selector) => document.querySelector(selector);
const dialog = $("dialog");
let active;
function refresh() {
  const count = discovered(s);
  const title = $("#" + active).textContent.replace(" ↗", "");
  let body = "";
  if (active === "world" || active === "mission") {
    body =
      "<p>Wybierz ekspedycję do obserwacji.</p>" +
      teams
        .map(
          (name, i) =>
            `<button data-team="${i}" class="${i === s.selected ? "selected" : ""}">${name} · pętla ${1 + Math.floor(s.progress[i])}</button>`,
        )
        .join("") +
      `<p>Odkryte tereny · ${count}/4<br>${terrains.slice(0, count).join(" • ")}</p>`;
  } else if (active === "crew") {
    body = s.crew
      .map(
        (p, i) =>
          `<div>${p.name} · ${teams[p.team] || "Baza"} · ${Math.floor(p.hp)}% · ${p.healing ? "Leczenie" : p.team < 3 ? "W terenie" : p.hp < 100 ? '<button data-heal="' + i + '">Lecz uraz</button>' : "Gotowy"}</div>`,
      )
      .join("");
  } else {
    body =
      `<p>Nałóż fragmenty DNA. Każda jedynka włącza pole. Dopasuj wzór, aby zwiększyć tempo wypraw o 25%.</p>
    Cel <code>${target}</code><br>DNA <code>${sequence(s)}</code><p>` +
      fragments
        .map(
          (row, i) =>
            `<button aria-pressed="${s.genes[i]}" class="${s.genes[i] ? "selected" : ""}" data-gene="${i}">${row}</button>`,
        )
        .join("") +
      "</p>" +
      (s.upgraded
        ? "Adaptacja aktywna · +25%"
        : sequence(s) === target
          ? '<button id="apply">Zastosuj adaptację</button>'
          : "");
  }
  $("article").innerHTML = "<h2>" + title + "</h2>" + body;
}
dialog.onclick = (e) => {
  const { team, heal, gene } = e.target.dataset;
  if (team !== undefined) {
    s.selected = Number(team);
    dialog.close();
    return;
  }
  if (heal !== undefined) s.crew[heal].healing = true;
  else if (gene !== undefined && !s.upgraded) s.genes[gene] = !s.genes[gene];
  else if (e.target.id === "apply" && sequence(s) === target) s.upgraded = true;
  else return;
  refresh();
};
for (const [id, [x, y, w, h]] of Object.entries(panels)) {
  const button = $("#" + id);
  Object.assign(button.style, {
    left: x / 14 + "%",
    top: y / 8.2 + "%",
    width: w / 14 + "%",
    height: h / 8.2 + "%",
  });
  button.onclick = () => {
    active = id;
    refresh();
    dialog.showModal();
  };
}
$("#pause").onclick = () => {
  s.paused = !s.paused;
  $("#pause").textContent = s.paused ? "Wznów" : "Pauza";
};
const config = await (await fetch("./data/window.json")).json();
new window.p5((p) => {
  p.setup = () => {
    p.createCanvas(config.width, config.height);
    p.frameRate(config.fps);
    p.textFont("monospace");
  };
  p.draw = () => {
    if (!dialog.open) advance(s, Math.min(p.deltaTime, 100) / 1000);
    drawBoard(p, s);
    const status =
      teams[s.selected] +
      " / PĘTLA " +
      (1 + Math.floor(s.progress[s.selected])) +
      " / " +
      discovered(s) +
      "⁄4";
    if ($("#status").textContent !== status) $("#status").textContent = status;
  };
}, $("#board"));
$("#zoom").onclick = () => {
  const large = $("main").classList.toggle("large");
  $("#zoom").textContent = large ? "−" : "＋";
};
