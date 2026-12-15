function rng(seed) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function watch(canvas, draw, { alpha = false, pause = true } = {}) {
  const ctx = canvas.getContext("2d", { alpha });
  if (!ctx) return () => {};
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0;
  let alive = true;
  let visible = true;
  let size = { w: 1, h: 1 };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    size = { w, h };
  }

  function frame(now) {
    if (!alive) return;
    if (visible || !pause) draw(ctx, size, reduce ? 0 : now, reduce);
    if (!reduce) raf = requestAnimationFrame(frame);
  }

  resize();
  draw(ctx, size, 0, reduce);
  if (!reduce) raf = requestAnimationFrame(frame);

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reduce) draw(ctx, size, 0, true);
  });
  resizeObserver.observe(canvas);

  let visibility;
  if (pause) {
    visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    visibility.observe(canvas);
  }

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    visibility?.disconnect();
  };
}

export function mountSky(canvas) {
  const next = rng(41);
  const stars = Array.from({ length: 520 }, () => ({
    x: next(),
    y: next(),
    r: next() * 1.35 + 0.15,
    a: next() * 0.55 + 0.12,
    tw: next() * Math.PI * 2,
    hue: next() > 0.62 ? next() * 360 : null,
  }));
  const streaks = Array.from({ length: 8 }, () => spawnStreak(next));

  function spawnStreak(rand) {
    // Random start point, random direction, random speed and length, so stars cross from all parts of the sky.
    return {
      x: rand(),
      y: rand(),
      ang: rand() * Math.PI * 2,
      len: 60 + rand() * 180,
      speed: 0.00006 + rand() * 0.00022,
      a: 0.08 + rand() * 0.14,
      life: rand(),
    };
  }

  return watch(
    canvas,
    (ctx, { w, h }, now) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      for (const star of stars) {
        const flicker = 0.65 + Math.sin(t * 1.4 + star.tw) * 0.35;
        ctx.fillStyle =
          star.hue == null
            ? `rgba(237, 234, 228, ${star.a * flicker})`
            : `hsla(${star.hue}, 72%, 74%, ${star.a * flicker})`;
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const streak of streaks) {
        streak.life += streak.speed * 16;
        if (streak.life > 1) {
          Object.assign(streak, spawnStreak(next));
          streak.life = 0;
        }
        const dx = Math.cos(streak.ang);
        const dy = Math.sin(streak.ang);
        const x = streak.x * w + dx * streak.life * 0.35 * w;
        const y = streak.y * h + dy * streak.life * 0.35 * w;
        const fade = Math.sin(Math.PI * Math.min(1, Math.max(0, streak.life)));
        const grad = ctx.createLinearGradient(x - dx * streak.len, y - dy * streak.len, x, y);
        grad.addColorStop(0, "rgba(243, 239, 230, 0)");
        grad.addColorStop(1, "rgba(255, 236, 214, " + streak.a * fade + ")");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - dx * streak.len, y - dy * streak.len);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    },
    { alpha: true, pause: false },
  );
}

export function mountDrift(canvas) {
  const next = rng(88);
  const motes = Array.from({ length: 70 }, () => ({
    x: next(),
    y: next(),
    r: 40 + next() * 140,
    a: 0.03 + next() * 0.06,
    s: 0.2 + next() * 0.6,
  }));
  return watch(canvas, (ctx, { w, h }, now) => {
    const t = now * 0.001;
    ctx.clearRect(0, 0, w, h);
    for (const mote of motes) {
      const x = ((mote.x + t * 0.008 * mote.s) % 1.2) * w;
      const y = (mote.y + Math.sin(t * 0.15 + mote.x * 6) * 0.03) * h;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, mote.r);
      grad.addColorStop(0, `rgba(224, 140, 70, ${mote.a})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, mote.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }, { alpha: true });
}

export function mountEclipse(canvas) {
  const next = rng(3);
  const stars = Array.from({ length: 80 }, () => ({
    x: next(),
    y: next() * 0.7,
    r: next() * 1.2 + 0.2,
    a: next() * 0.5 + 0.1,
  }));
  return watch(canvas, (ctx, { w, h }, now) => {
    const t = now * 0.001;
    ctx.clearRect(0, 0, w, h);
    for (const star of stars) {
      ctx.fillStyle = `rgba(237, 234, 228, ${star.a})`;
      ctx.beginPath();
      ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
    const cx = w * 0.5;
    const cy = 72;
    const radius = 28;
    const glow = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 3);
    glow.addColorStop(0, "rgba(255, 200, 120, 0.2)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255, 214, 160, 0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();
    const shift = radius * (0.42 + Math.sin(t * 0.35) * 0.04);
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(cx + shift, cy - shift * 0.15, radius * 0.96, 0, Math.PI * 2);
    ctx.fill();
  }, { alpha: true });
}

function spike(ctx, x, y, r, hue) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = `hsla(${hue}, 80%, 86%, 0.9)`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-r, 0);
  ctx.lineTo(r, 0);
  ctx.moveTo(0, -r * 0.7);
  ctx.lineTo(0, r * 0.7);
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(0, 0, 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function mountFolio(canvas) {
  const kind = canvas.dataset.scene || "ring";
  const next = rng(kind.length * 13 + 5);
  const stars = Array.from({ length: 70 }, () => ({
    x: next(),
    y: next(),
    r: next() * 1.2 + 0.15,
    hue: next() * 360,
    a: 0.3 + next() * 0.6,
  }));
  return watch(canvas, (ctx, { w, h }, now) => {
    const t = now * 0.001;
    ctx.fillStyle = "#07060a";
    ctx.fillRect(0, 0, w, h);
    for (const star of stars) {
      ctx.fillStyle = `hsla(${star.hue}, 75%, 74%, ${star.a})`;
      ctx.beginPath();
      ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
    const cx = w * 0.5;
    const cy = h * 0.5;
    const unit = Math.min(w, h);
    if (kind === "spiral") {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.12);
      ctx.strokeStyle = "hsla(205, 85%, 70%, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 180; i++) {
        const a = i * 0.2;
        const rad = 4 + i * 0.55;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad * 0.55;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "hsla(28, 90%, 64%, 0.75)";
      ctx.beginPath();
      for (let i = 0; i < 180; i++) {
        const a = i * 0.2 + Math.PI;
        const rad = 4 + i * 0.55;
        const x = Math.cos(a) * rad;
        const y = Math.sin(a) * rad * 0.55;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    } else if (kind === "cluster") {
      for (let i = 0; i < 46; i++) {
        const a = i * 2.4 + t * 0.2;
        const rad = (0.15 + (i % 7) * 0.08) * unit;
        const x = cx + Math.cos(a) * rad;
        const y = cy + Math.sin(a) * rad * 0.72;
        ctx.fillStyle = `hsla(${(i * 37) % 360}, 80%, 68%, 0.85)`;
        ctx.beginPath();
        ctx.arc(x, y, 1.4 + (i % 4), 0, Math.PI * 2);
        ctx.fill();
      }
      spike(ctx, cx + unit * 0.18, cy - unit * 0.1, 9, 42);
    } else {
      const glow = ctx.createRadialGradient(cx, cy, unit * 0.05, cx, cy, unit * 0.46);
      glow.addColorStop(0, "rgba(120, 140, 255, 0.35)");
      glow.addColorStop(0.55, "rgba(255, 90, 140, 0.18)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.08);
      ctx.strokeStyle = "hsla(332, 78%, 66%, 0.85)";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(0, 0, unit * 0.28, unit * 0.18, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "hsla(258, 70%, 74%, 0.7)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 0, unit * 0.16, unit * 0.1, 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      spike(ctx, cx + unit * 0.22, cy - unit * 0.08, 14, 180);
    }
  });
}
