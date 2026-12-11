// Efek gelombang jaring topografi pada semua wadah ber-atribut [data-wave-photo]
(function initPaloAltoWaves() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const boxes = Array.from(document.querySelectorAll('[data-wave-photo]'));
  if (!boxes.length) return;

  const instances = boxes.map((box, idx) => {
    const imgs = box.querySelectorAll('img');
    imgs.forEach(img => {
      img.classList.add('relative', 'z-10');
    });

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'pointer-events-none absolute inset-0 z-0 h-full w-full';
    box.prepend(canvas);

    return {
      box,
      canvas,
      ctx: canvas.getContext('2d'),
      width: 0,
      height: 0,
      dpr: 1,
      phase: idx * 0.9
    };
  });

  function resizeAll() {
    instances.forEach(item => {
      const rect = item.box.getBoundingClientRect();
      item.dpr = Math.min(window.devicePixelRatio || 1, 2);
      item.width = Math.max(1, rect.width);
      item.height = Math.max(1, rect.height);
      item.canvas.width = Math.round(item.width * item.dpr);
      item.canvas.height = Math.round(item.height * item.dpr);
      item.ctx.setTransform(item.dpr, 0, 0, item.dpr, 0, 0);
    });
  }

  function waveY(nx, rNorm, width, height, t, phase) {
    const baseBand = height * 0.56;
    const arch = Math.sin(nx * Math.PI * 1.15 - 0.15) * (height * 0.16);
    const swell = Math.sin(nx * 4.4 + t * 0.85 + phase) * (height * 0.085);
    const ripple = Math.cos(nx * 8.2 - t * 0.6 + rNorm * 3.2 + phase) * (height * 0.025);
    const bandSpread = rNorm * (height * 0.24 + Math.sin(nx * Math.PI * 2 + t * 0.5 + phase) * (height * 0.06));
    return baseBand - arch + swell + ripple + bandSpread;
  }

  let t = 0;

  function renderAll() {
    instances.forEach(item => {
      const { ctx, width, height, phase } = item;
      if (width <= 4 || height <= 4) return;

      ctx.clearRect(0, 0, width, height);

      const tealGlow = ctx.createRadialGradient(
        width * 0.78, height * 0.34, width * 0.02,
        width * 0.72, height * 0.42, width * 0.52
      );
      tealGlow.addColorStop(0, 'rgba(34, 197, 158, 0.22)');
      tealGlow.addColorStop(0.5, 'rgba(13, 148, 136, 0.10)');
      tealGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = tealGlow;
      ctx.fillRect(0, 0, width, height);

      const orangeGlow = ctx.createRadialGradient(
        width * 0.28, height * 0.72, width * 0.02,
        width * 0.35, height * 0.65, width * 0.55
      );
      orangeGlow.addColorStop(0, 'rgba(250, 88, 45, 0.18)');
      orangeGlow.addColorStop(0.6, 'rgba(180, 45, 18, 0.06)');
      orangeGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = orangeGlow;
      ctx.fillRect(0, 0, width, height);

      const lineGrad = ctx.createLinearGradient(width * 0.15, height * 0.85, width * 0.92, height * 0.2);
      lineGrad.addColorStop(0, 'rgba(250, 88, 45, 0.48)');
      lineGrad.addColorStop(0.45, 'rgba(167, 243, 208, 0.28)');
      lineGrad.addColorStop(0.75, 'rgba(45, 212, 191, 0.42)');
      lineGrad.addColorStop(1, 'rgba(20, 184, 166, 0.18)');

      const ribbons = 28;
      const cols = 46;
      const grid = [];

      for (let r = 0; r < ribbons; r++) {
        const rNorm = r / (ribbons - 1) - 0.5;
        const row = [];
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols;
          const x = nx * width;
          const y = waveY(nx, rNorm, width, height, t, phase);
          row.push({ x, y });
        }
        grid.push(row);
      }

      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 0.9;

      for (let r = 0; r < ribbons; r++) {
        ctx.beginPath();
        grid[r].forEach((pt, c) => {
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(153, 246, 228, 0.14)';
      ctx.lineWidth = 0.7;
      for (let c = 0; c <= cols; c += 2) {
        ctx.beginPath();
        for (let r = 0; r < ribbons; r++) {
          const pt = grid[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      const bottomFade = ctx.createLinearGradient(0, height * 0.68, 0, height);
      bottomFade.addColorStop(0, 'rgba(0, 0, 0, 0)');
      bottomFade.addColorStop(1, 'rgba(0, 0, 0, 0.92)');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, height * 0.68, width, height * 0.32);
    });

    if (!reduceMotion) {
      t += 0.01;
      requestAnimationFrame(renderAll);
    }
  }

  resizeAll();
  renderAll();
  window.addEventListener('resize', () => {
    resizeAll();
    if (reduceMotion) renderAll();
  });
})();