/* Conway's Game of Life on the background */
(function () {
  const CELL_SIZE = 4, ALIVE_COLOR = '#00cc66', TICK_INTERVAL = 100, DENSITY = 0.2;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('life-canvas');
  const ctx = canvas.getContext('2d');
  let rows, cols, grid, last = 0;

  function reset() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    cols = Math.ceil(canvas.width / CELL_SIZE);
    rows = Math.ceil(canvas.height / CELL_SIZE);
    grid = new Uint8Array(rows * cols).map(() => Math.random() < DENSITY ? 1 : 0);
    draw();
  }

  function neighbors(r, c) {
    let n = 0;
    for (let i = Math.max(0, r - 1); i <= Math.min(rows - 1, r + 1); i++)
      for (let j = Math.max(0, c - 1); j <= Math.min(cols - 1, c + 1); j++)
        n += grid[i * cols + j];
    return n - grid[r * cols + c];
  }

  function step() {
    const next = new Uint8Array(rows * cols);
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const n = neighbors(r, c);
        next[r * cols + c] = n === 3 || (n === 2 && grid[r * cols + c]) ? 1 : 0;
      }
    grid = next;
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = ALIVE_COLOR;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        if (grid[r * cols + c]) ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
  }

  function loop(t) {
    if (t - last > TICK_INTERVAL) { step(); draw(); last = t; }
    requestAnimationFrame(loop);
  }

  // Phones fire "resize" when the address bar hides; only restart on real changes
  addEventListener('resize', () => {
    if (innerWidth !== canvas.width || innerHeight > canvas.height + 120) reset();
  });
  reset();
  if (!still) requestAnimationFrame(loop);

  /* Greetings */
  const greetings = [['Hola, extraño', 'es'], ['Hello, stranger', 'en'], ['你好，陌生人', 'zh'], ['こんにちは、見知らぬ人', 'ja'],
                     ['Bonjour, inconnu', 'fr'], ['Salve, sconosciuto', 'it'], ['Olá, desconhecido', 'pt'], ['안녕하세요, 낯선 분', 'ko'],
                     ['مرحباً أيها الغريب', 'ar']];
  const el = document.getElementById('greetings');
  let id = 0;
  function show() {
    [el.textContent, el.lang] = greetings[id];
    el.style.opacity = 1;
    if (still) return;
    setTimeout(() => {
      el.style.opacity = 0;
      id = (id + 1) % greetings.length;
      setTimeout(show, 800);
    }, 1500);
  }
  show();
})();
