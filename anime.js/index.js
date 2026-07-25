const { animate, createTimeline, stagger } = anime;

// 1. Spring Bounce
document.getElementById('springBtn').addEventListener('click', () => {
  animate('#springBall', {
    translateY: [
      { to: -60, ease: 'inQuad', duration: 200 },
      { to: 0, ease: 'easeOutElastic(.5)' },
    ],
    scale: [
      { to: 1.2, duration: 200 },
      { to: 1, ease: 'easeOutElastic(.5)' },
    ],
  });
});

// 2. Stagger Grid
const staggerGrid = document.getElementById('staggerGrid');
for (let i = 0; i < 25; i++) {
  const cell = document.createElement('div');
  cell.className = 'stagger-cell';
  staggerGrid.appendChild(cell);
}

document.getElementById('staggerBtn').addEventListener('click', () => {
  animate('.stagger-cell', {
    scale: [
      { to: 1.8, ease: 'inOut(3)', duration: 200 },
      { to: 1, ease: 'inOut(3)' },
    ],
    delay: stagger(20, { grid: [5, 5] }),
    loop: false,
  });
});

// 3. Timeline
const tl = createTimeline({ defaults: { ease: 'inOut(2)' } });

document.getElementById('timelineBtn').addEventListener('click', () => {
  tl.restart();
});

tl
  .add('#timelineFill', { width: '100%', duration: 1000 })
  .add('#timelineFill', { background: 'linear-gradient(90deg, #6bcb77, #4d96ff)', duration: 500 }, '-=500');

// 4. Rotation
let rotCount = 0;
document.getElementById('rotBtn').addEventListener('click', () => {
  rotCount++;
  animate('#rotBox', {
    rotate: rotCount * 360,
    ease: 'out(4)',
    duration: 800,
  });
});

// 5. Text Animation
document.getElementById('textBtn').addEventListener('click', () => {
  animate('#textAnim', {
    scale: [
      { to: 1.3, ease: 'inOut(3)', duration: 300 },
      { to: 1, ease: 'inOut(3)' },
    ],
    color: [
      { to: '#ffd93d' },
      { to: '#ff6b6b' },
    ],
    duration: 600,
  });
});

// 6. Orbit Motion
let orbitRunning = false;
const orbitBtn = document.getElementById('orbitBtn');
const orbitTL = createTimeline({ loop: true });

orbitTL
  .add('#orbitDot', { translateX: 80, duration: 500, ease: 'inOut(1)' })
  .add('#orbitDot', { translateY: -60, duration: 400, ease: 'inOut(1)' })
  .add('#orbitDot', { translateX: -80, duration: 500, ease: 'inOut(1)' })
  .add('#orbitDot', { translateY: 0, duration: 400, ease: 'inOut(1)' });

orbitBtn.addEventListener('click', () => {
  if (orbitRunning) {
    orbitTL.pause();
    orbitBtn.textContent = 'Play';
  } else {
    orbitTL.play();
    orbitBtn.textContent = 'Pause';
  }
  orbitRunning = !orbitRunning;
});

// 7. Scale Pulse
document.getElementById('pulseBtn').addEventListener('click', () => {
  animate('#pulseBall', {
    scale: [
      { to: 0.6, duration: 300 },
      { to: 1.4, duration: 300 },
      { to: 1, duration: 400 },
    ],
  });
});

// 8. Color Shift
document.getElementById('colorBtn').addEventListener('click', () => {
  animate('#colorBox', {
    backgroundColor: [
      { to: '#ff6b6b' },
      { to: '#ffd93d' },
      { to: '#6bcb77' },
      { to: '#4d96ff' },
      { to: '#ff6b6b' },
    ],
    borderRadius: [
      { to: '50%' },
      { to: '16px' },
    ],
    duration: 1200,
  });
});

// Initial stagger entrance animation on page load
animate('.card', {
  translateY: [40, 0],
  opacity: [0, 1],
  delay: stagger(100),
  duration: 600,
  ease: 'out(2)',
});
