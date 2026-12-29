(() => {
  'use strict';
  const stage = document.querySelector('.stage');
  const game = document.getElementById('game');
  if (!stage || !game) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'ambience-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  stage.insertBefore(canvas, stage.querySelector('.overlay'));
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) { canvas.remove(); return; }

  const reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false, addEventListener() {} };
  const palette = ['#a8f4c7', '#8bdce2', '#f5d98e'];
  let width = 0, height = 0, dpr = 1, frame = 0, last = 0;
  let motes = [];
  let running = true;

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(18, Math.min(42, Math.round(width * height / 18000)));
    motes = Array.from({ length: count }, (_, i) => ({
      x: ((i * 97.31) % 100) / 100 * width,
      y: ((i * 61.73) % 100) / 100 * height,
      radius: 0.8 + (i % 4) * 0.38,
      speed: 3 + (i % 5) * 1.15,
      drift: ((i % 7) - 3) * 1.8,
      phase: i * 1.71,
      color: palette[i % palette.length]
    }));
    paint(0);
  }

  function paint(dt) {
    ctx.clearRect(0, 0, width, height);
    const glow = ctx.createRadialGradient(width * .5, height * .56, 8, width * .5, height * .56, Math.max(width, height) * .64);
    glow.addColorStop(0, 'rgba(90, 219, 174, .035)');
    glow.addColorStop(1, 'rgba(5, 17, 29, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    for (const mote of motes) {
      if (dt && !reducedMotion.matches) {
        mote.y -= mote.speed * dt;
        mote.x += Math.sin(mote.phase) * mote.drift * dt;
        mote.phase += dt * .55;
        if (mote.y < -8) { mote.y = height + 8; mote.x = (mote.x + width * .37) % width; }
        if (mote.x < -8) mote.x = width + 8;
        if (mote.x > width + 8) mote.x = -8;
      }
      const pulse = .48 + .32 * Math.sin(mote.phase * 1.7);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = mote.color;
      ctx.shadowColor = mote.color;
      ctx.shadowBlur = mote.radius * 5;
      ctx.beginPath();
      ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
  }

  function tick(now) {
    if (!running) return;
    const dt = last ? Math.min(.04, (now - last) / 1000) : 0;
    last = now;
    paint(dt);
    if (!reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function start() {
    if (running && !frame && !reducedMotion.matches && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  // ResizeObserver is preferred; the window listener keeps the effect functional in older browsers.
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }
  resize();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else { last = 0; start(); }
  });
  reducedMotion.addEventListener?.('change', () => {
    if (reducedMotion.matches) { stop(); paint(0); }
    else start();
  });
  if (!reducedMotion.matches) start();
})();