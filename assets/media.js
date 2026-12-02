const canvas = document.querySelector('#garland');
const context = canvas.getContext('2d');
const toggle = document.querySelector('#light-toggle');
const color = document.querySelector('#light-color');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const colors = ['#ffb58c', '#ffe285', '#a4ddae', '#b9d2ff'];
let paused = preference.matches;
let multicolor = false;
let animation;
let phase = 0;
let previous;


// Positions follow the bulbs woven through the photographed garland.
const bulbs = [
  [.054,.39], [.106,.30], [.183,.245], [.248,.241], [.284,.244],
  [.363,.244], [.44,.30], [.616,.294], [.672,.315], [.718,.287],
  [.816,.296], [.848,.245], [.972,.459], [.944,.54]
];
function draw(time) {
  if (previous !== undefined) phase += Math.min(time - previous, 50) / 600;
  previous = time;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  bulbs.forEach(([u, v], index) => {
    const x = u * width;
    const y = v * height;
    const tint = multicolor ? colors[index % colors.length] : '#ffcf78';
    const strength = .5 + .5 * Math.sin(phase * (1 + index % 4 * .13) + index * 2.4);
    const radius = 5 + 16 * strength;
    const glow = context.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, '#fff9df');
    glow.addColorStop(.24, tint + 'aa');
    glow.addColorStop(1, tint + '00');
    context.fillStyle = glow;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    const sparkle = strength ** 7;
    const ray = 2 + 8 * sparkle;
    context.save();
    context.translate(x, y);
    context.rotate(.18);
    context.globalAlpha = sparkle * .85;
    context.fillStyle = '#fff8d9';
    context.beginPath();
    context.moveTo(0, -ray);
    context.lineTo(1, -1);
    context.lineTo(ray, 0);
    context.lineTo(1, 1);
    context.lineTo(0, ray);
    context.lineTo(-1, 1);
    context.lineTo(-ray, 0);
    context.lineTo(-1, -1);
    context.closePath();
    context.fill();
    context.restore();
  });
  if (!paused) animation = requestAnimationFrame(draw);
}
function update() {
  cancelAnimationFrame(animation);
  previous = undefined;
  toggle.textContent = paused ? 'Play lights' : 'Pause lights';
  color.setAttribute('aria-pressed', String(multicolor));
  draw(performance.now());
}
if (context) {
  toggle.hidden = false;
  color.hidden = false;
  toggle.addEventListener('click', () => { paused = !paused; update(); });
  color.addEventListener('click', () => { multicolor = !multicolor; update(); });
  preference.addEventListener('change', () => { paused = preference.matches; update(); });
  update();
}