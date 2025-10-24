// Basic 2D Fluid-like Canvas Animation
const canvas = document.getElementById('fluidCanvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

// Drop particles that move like fluid ripples
let drops = [];
let mouse = { x: 0, y: 0 };

canvas.addEventListener('mousemove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  drops.push({
    x: e.clientX,
    y: e.clientY,
    radius: 5,
    alpha: 1,
    color: `hsl(${Math.random() * 360}, 100%, 60%)`
  });
});

function draw() {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < drops.length; i++) {
    let d = drops[i];
    ctx.beginPath();
    ctx.fillStyle = d.color;
    ctx.globalAlpha = d.alpha;
    ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
    ctx.fill();

    // Animate outward ripple
    d.radius += 1.5;
    d.alpha -= 0.02;

    if (d.alpha <= 0) drops.splice(i, 1);
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

draw();
