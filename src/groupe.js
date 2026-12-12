const REST_YAW = 0.22;
const REST_PITCH = 1.2;

function rand(seed) {
  return function next() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cloud(next, count, spec) {
  const points = [];
  for (let i = 0; i < count; i++) {
    const arm = i % spec.arms;
    const t = next();
    const radius = spec.inner + (spec.outer - spec.inner) * t ** spec.power;
    const twist = radius * spec.twist + (arm * Math.PI * 2) / spec.arms;
    const scatter = spec.scatter + radius * 0.06;
    const theta = twist + (next() - 0.5) * spec.spread;
    points.push({
      x: spec.ox + Math.cos(theta) * radius + (next() - 0.5) * scatter,
      y: spec.oy + (next() - 0.5) * spec.thick,
      z: spec.oz + Math.sin(theta) * radius + (next() - 0.5) * scatter,
      size: spec.size * (0.45 + next()),
      alpha: spec.alpha * (0.4 + next() * 0.6),
      hue: spec.hue + (next() - 0.5) * spec.hueSpread + (radius / spec.outer) * spec.hueDrift,
    });
  }
  return points;
}

export function mountGroupe(canvas, section) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const next = rand(2026);
  const group = [
    ...cloud(next, 4200, {
      arms: 1, inner: 0.36, outer: 0.98, power: 0.55, twist: 0,
      scatter: 0.04, spread: Math.PI * 2, thick: 0.1, size: 2.2, alpha: 0.5,
      ox: 0, oy: 0, oz: 0, hue: 334, hueSpread: 22, hueDrift: -16,
    }),
    ...cloud(next, 1600, {
      arms: 2, inner: 0.02, outer: 0.32, power: 0.7, twist: 4.8,
      scatter: 0.02, spread: 0.55, thick: 0.04, size: 1.5, alpha: 0.8,
      ox: 0, oy: 0, oz: 0, hue: 222, hueSpread: 14, hueDrift: 10,
    }),
    ...cloud(next, 640, {
      arms: 2, inner: 0.01, outer: 0.16, power: 0.6, twist: 5.2,
      scatter: 0.012, spread: 0.4, thick: 0.02, size: 1.15, alpha: 0.9,
      ox: -1.18, oy: 0.04, oz: 0.22, hue: 18, hueSpread: 10, hueDrift: 6,
    }),
  ];
  const stars = Array.from({ length: 460 }, () => ({
    x: next(),
    y: next(),
    r: next() * 1.25 + 0.15,
    a: next() * 0.55 + 0.08,
    hue: next() > 0.55 ? next() * 360 : null,
  }));
  const spikeHues = [36, 204, 332, 48];
  const spikes = Array.from({ length: 5 }, (_, i) => ({
    x: next() * 0.58,
    y: 0.16 + next() * 0.68,
    r: 7 + next() * 12,
    hue: spikeHues[i % spikeHues.length],
  }));

  let yaw = REST_YAW;
  let pitch = REST_PITCH;
  let vy = 0;
  let vp = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let idle = 0;
  let raf = 0;
  let alive = true;
  let visible = true;
  let size = { w: 1, h: 1 };
  let last = performance.now();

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

  function project(x, y, z) {
    const cyaw = Math.cos(yaw);
    const syaw = Math.sin(yaw);
    const x1 = x * cyaw + z * syaw;
    const z1 = -x * syaw + z * cyaw;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const depth = 2.6 + z2;
    const s = 1.7 / depth;
    return { x: x1 * s, y: y2 * s, z: z2, s };
  }

  function draw() {
    const { w, h } = size;
    const narrow = w < 860;
    const cx = narrow ? w * 0.5 : w * 0.34;
    const cy = h * (narrow ? 0.5 : 0.52);
    const unit = Math.min(w, h) * (narrow ? 0.42 : 0.34);

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    for (const star of stars) {
      const parallax = (yaw - REST_YAW) * 18;
      ctx.fillStyle =
        star.hue == null
          ? `rgba(237, 234, 228, ${star.a})`
          : `hsla(${star.hue}, 75%, 74%, ${star.a})`;
      ctx.beginPath();
      ctx.arc(star.x * w + parallax, star.y * h, star.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const origin = project(0, 0, 0);
    const gx = cx + origin.x * unit;
    const gy = cy + origin.y * unit;
    const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, unit * 0.72);
    glow.addColorStop(0, "rgba(255, 186, 214, 0.45)");
    glow.addColorStop(0.35, "rgba(90, 110, 255, 0.16)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1, 0.78);
    const body = ctx.createRadialGradient(0, 0, unit * 0.05, 0, 0, unit * 0.58);
    body.addColorStop(0, "rgba(170, 190, 255, 0.42)");
    body.addColorStop(0.42, "rgba(255, 70, 130, 0.22)");
    body.addColorStop(0.72, "rgba(255, 140, 90, 0.1)");
    body.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(0, 0, unit * 0.58, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const plotted = group.map((point) => {
      const p = project(point.x, point.y, point.z);
      return { point, p };
    });
    plotted.sort((a, b) => a.p.z - b.p.z);

    ctx.globalCompositeOperation = "lighter";
    for (const item of plotted) {
      const { point, p } = item;
      const x = cx + p.x * unit;
      const y = cy + p.y * unit;
      const radius = Math.max(0.3, point.size * p.s * 1.15);
      ctx.fillStyle = `hsla(${point.hue}, 78%, 68%, ${point.alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";

    for (const spike of spikes) {
      const sx = spike.x * w + (yaw - REST_YAW) * 18;
      const sy = spike.y * h;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.strokeStyle = `hsla(${spike.hue}, 85%, 84%, 0.85)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-spike.r, 0);
      ctx.lineTo(spike.r, 0);
      ctx.moveTo(0, -spike.r * 0.72);
      ctx.lineTo(0, spike.r * 0.72);
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(0, 0, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const core = project(0, 0, 0);
    ctx.fillStyle = "#fff8eb";
    ctx.beginPath();
    ctx.arc(cx + core.x * unit, cy + core.y * unit, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  function step(now) {
    const dt = Math.min(48, now - last);
    last = now;
    if (!dragging) {
      yaw += vy;
      pitch += vp;
      vy *= 0.93;
      vp *= 0.93;
      pitch = Math.max(-1.15, Math.min(1.25, pitch));
      idle += dt;
      if (idle > 8000) {
        yaw += (REST_YAW - yaw) * 0.015;
        pitch += (REST_PITCH - pitch) * 0.015;
      }
    }
  }

  function frame(now) {
    if (!alive) return;
    if (!reduce) step(now);
    if (visible) draw();
    if (!reduce) raf = requestAnimationFrame(frame);
  }

  function onDown(event) {
    if (event.target.closest(".groupe-col")) return;
    dragging = true;
    idle = 0;
    vy = 0;
    vp = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture?.(event.pointerId);
  }

  function onMove(event) {
    if (!dragging) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    yaw += dx * 0.006;
    pitch += dy * 0.004;
    pitch = Math.max(-1.15, Math.min(1.25, pitch));
    vy = dx * 0.006;
    vp = dy * 0.004;
    idle = 0;
  }

  function onUp() {
    dragging = false;
    idle = 0;
  }

  resize();
  draw();
  if (!reduce) raf = requestAnimationFrame(frame);

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (reduce) draw();
  });
  resizeObserver.observe(canvas);

  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  const visibility = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (entry.isIntersecting) section.classList.add("is-in");
    },
    { threshold: 0.2 },
  );
  visibility.observe(section);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    visibility.disconnect();
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
  };
}
