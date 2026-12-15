// Storage can be disabled when the portfolio opens from disk.
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Session-only presentation. */ }
}
const toggle = document.querySelector('#world');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let night = (read('world') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'studio')) === 'night';
function theme() {
  document.documentElement.dataset.world = night ? 'night' : 'studio';
  toggle.textContent = night ? '☾ Afterglow' : '☼ Living Studio';
  toggle.setAttribute('aria-label', 'Switch to ' + (night ? 'Living Studio' : 'Afterglow'));
}
theme();
toggle.hidden = false;
const arrival = document.querySelector('.arrival');
if (!motion.matches && !read('visited') && !location.hash) {
  arrival.hidden = false;
  window.setTimeout(() => { arrival.hidden = true; }, 1350);
}
remember('visited', 'yes');

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
let frame = 0;
let visible = true;
let pointer = 0;
function paint(time) {
  if (!ctx) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.translate(width / 2, height / 2);
  const radius = Math.min(width, height) * .35;
  const phase = motion.matches ? 0 : Math.sin(time / 6400) * .16 + pointer;
  // Fold contour lines around a common centre to form a paper rosette or a luminous orbit.
  for (let line = 0; line < 85; line++) {
    const angle = line / 85 * Math.PI * 2;
    ctx.save();
    ctx.rotate(angle + phase);
    ctx.beginPath();
    if (night) {
      ctx.ellipse(radius * .12, 0, radius * (1 + .22 * Math.cos(3 * angle + phase)), radius * .31, .36, 0, Math.PI * 2);
    } else {
      ctx.moveTo(0, 0);
      const length = radius * (1 + .22 * Math.sin(5 * angle + phase));
      ctx.bezierCurveTo(length * .18, -radius * .65, length * 1.2, -radius * .53, length, 0);
      ctx.bezierCurveTo(length * .8, radius * .32, radius * .2, radius * .14, 0, 0);
    }
    ctx.strokeStyle = night ? (line % 3 ? '#b7a7d17a' : '#f0968099') : (line % 3 ? '#ac624690' : '#677e6c99');
    ctx.stroke();
    ctx.restore();
  }
}
function tick(time) {
  paint(time);
  if (visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick);
}
function restart() {
  cancelAnimationFrame(frame);
  tick(performance.now());
}
toggle.addEventListener('click', () => {
  night = !night;
  remember('world', night ? 'night' : 'studio');
  theme();
  restart();
});
document.querySelector('.hero').addEventListener('pointermove', event => {
  pointer = (event.clientX / innerWidth - .5) * .21;
});
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); }).observe(canvas);
motion.addEventListener('change', restart);
window.addEventListener('resize', restart);
document.addEventListener('visibilitychange', restart);
restart();
