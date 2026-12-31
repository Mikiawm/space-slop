import { advance } from './simulation.js';
import { drawLanding } from './render.js';

const scene = document.querySelector('#scene');
const button = document.querySelector('button');
const state = { time: 0, paused: matchMedia('(prefers-reduced-motion: reduce)').matches };

async function start() {
  const response = await fetch('./data/window.json');
  if (!response.ok) throw new Error(response.statusText);
  const config = await response.json();
  document.title = config.title;
  scene.replaceChildren();

  new window.p5(p => {
    function updatePause() {
      button.textContent = state.paused ? 'Wznów' : 'Pauza';
      if (state.paused) p.noLoop();
      else if (!p.isLooping()) p.loop();
    }

    p.setup = () => {
      p.createCanvas(config.width, config.height);
      p.frameRate(config.fps);
      p.describe('Astronauta w pomarańczowym skafandrze obok lądownika na obcej planecie.');
      button.disabled = false;
      button.onclick = () => {
        state.paused = !state.paused;
        updatePause();
      };
      updatePause();
    };

    p.draw = () => {
      advance(state, Math.min(p.deltaTime, 100) / 1000);
      drawLanding(p, state.time);
    };
  }, scene);
}

start().catch(error => {
  scene.textContent = 'Nie udało się uruchomić prototypu. Sprawdź serwer HTTP i plik data/window.json.';
  console.error(error);
});
