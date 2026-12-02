const canvas = document.querySelector('#snow');
const context = canvas.getContext('2d');
const button = document.querySelector('#snow-button');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const flakes = Array.from({ length: 58 }, (_, i) => ({
  x: (i * 0.618) % 1, y: (i * 0.371) % 1, size: 1 + i % 4 * 0.45, speed: 12 + i % 9 * 3
}));
let paused = preference.matches;
let animation;
let previous;
function draw(time) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
  }
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.clearRect(0, 0, width, height);
  const elapsed = previous === undefined ? 0 : Math.min((time - previous) / 1000, 0.05);
  previous = time;
  context.fillStyle = 'rgba(255,245,220,.72)';
  for (const [i, flake] of flakes.entries()) {
    flake.y = (flake.y + elapsed * flake.speed / Math.max(1, height)) % 1;
    context.beginPath();
    context.arc(flake.x * width + Math.sin(flake.y * 7 + i) * 9, flake.y * height, flake.size, 0, Math.PI * 2);
    context.fill();
  }
  if (!paused) animation = requestAnimationFrame(draw);
}
function update() {
  cancelAnimationFrame(animation);
  previous = undefined;
  button.textContent = paused ? 'Play snowfall' : 'Pause snowfall';
  draw(performance.now());
}
if (context) {
  button.hidden = false;
  button.addEventListener('click', () => { paused = !paused; update(); });
  preference.addEventListener('change', () => { paused = preference.matches; update(); });
  addEventListener('resize', update);
  update();
}