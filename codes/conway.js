const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const toggle = document.getElementById('toggle');
const CELL = 12;
let rows, cols, grid, timer = null, paint = null, lastCell = null;

const empty = () => Array.from({ length: rows }, () => Array(cols).fill(0));

function draw() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(0, 204, 102, 0.14)';
  for (let c = 1; c < cols; c++) ctx.fillRect(c * CELL, 0, 1, canvas.height);
  for (let r = 1; r < rows; r++) ctx.fillRect(0, r * CELL, canvas.width, 1);
  ctx.fillStyle = '#00cc66';
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (grid[r][c]) ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 1, CELL - 1);
}

// Fit the board to the page, keeping the cells already drawn
function resize() {
  const old = grid;
  cols = Math.floor(canvas.parentElement.clientWidth / CELL);
  rows = Math.max(20, Math.floor(innerHeight * 0.55 / CELL));
  canvas.width = cols * CELL;
  canvas.height = rows * CELL;
  grid = empty();
  if (old) grid = grid.map((row, r) => row.map((_, c) => (old[r] && old[r][c]) || 0));
  draw();
}

// The board is a torus: opposite sides are glued
function countNeighbors(r, c) {
  let n = 0;
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++)
      if (i || j) n += grid[(r + i + rows) % rows][(c + j + cols) % cols];
  return n;
}

function step() {
  grid = grid.map((row, r) => row.map((alive, c) => {
    const n = countNeighbors(r, c);
    return n === 3 || (alive && n === 2) ? 1 : 0;
  }));
  draw();
}

function toggleGame() {
  if (timer) { clearInterval(timer); timer = null; } else timer = setInterval(step, 100);
  toggle.textContent = timer ? 'Pause' : 'Start';
}

function paintCell(e) {
  const box = canvas.getBoundingClientRect();
  const c = Math.floor((e.clientX - box.left - canvas.clientLeft) / canvas.clientWidth * cols);
  const r = Math.floor((e.clientY - box.top - canvas.clientTop) / canvas.clientHeight * rows);
  if (r < 0 || c < 0 || r >= rows || c >= cols || lastCell === r + ',' + c) return;
  lastCell = r + ',' + c;
  if (paint === null) paint = grid[r][c] ? 0 : 1;
  grid[r][c] = paint;
  draw();
}

canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); paint = lastCell = null; paintCell(e); });
canvas.addEventListener('pointermove', e => { if (paint !== null) paintCell(e); });
for (const end of ['pointerup', 'pointercancel']) canvas.addEventListener(end, () => { paint = lastCell = null; });
toggle.addEventListener('click', toggleGame);
document.getElementById('random').addEventListener('click', () => {
  grid = grid.map(row => row.map(() => Math.random() < 0.25 ? 1 : 0)); draw();
});
document.getElementById('clear').addEventListener('click', () => { grid = empty(); draw(); if (timer) toggleGame(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.target.closest('a, button')) toggleGame();
});
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; resize(); } });
resize();
