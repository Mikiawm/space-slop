// Czas symulacji w sekundach. Ten moduł nie korzysta z p5 ani z DOM.
export function advance(state, seconds) {
  if (!state.paused) state.time += seconds;
}
