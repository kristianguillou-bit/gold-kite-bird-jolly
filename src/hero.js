import { bend } from "./lens.js";

const IVORY = "rgba(243, 239, 230,";
const COPPER = "rgba(224, 163, 106,";

function mulberry32(seed) {
  return function rand() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mountHero(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return () => {};

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const section = canvas.closest("section");
  const pointer = { x: -4000, y: -4000, on: false };
  const rand = mulberry32(11);
  const stars = Array.from({ length: 280 }, () => ({
    x: rand(),
    y: rand(),
    r: rand() * 1.35 + 0.15,
    a: rand() * 0.55 + 0.1,
    tw: rand() * Math.PI * 2,
  }));
  // Shooting stars: each one gets its own entry point, direction, speed and length when it spawns.
  const streaks = Array.from({ length: 12 }, () => ({ ready: false, life: rand() }));
  let lastNow = 0;
  function spawnStreak(streak, keepLife) {
    const { w, h } = size;
    const r = Math.random;
    let x;
    let y;
    let ang;
    if (r() < 0.65) {
      // enter from one of the four edges, heading inward with some sideways spread
      const edge = Math.floor(r() * 4);
      const spread = (r() - 0.5) * Math.PI * 0.7;
      const base = [Math.PI / 2, Math.PI, -Math.PI / 2, 0][edge];
      ang = base + spread;
      x = [r() * w, w + 10, r() * w, -10][edge];
      y = [-10, r() * h, h + 10, r() * h][edge];
    } else {
      // or streak across from somewhere inside the sky, at any angle
      x = r() * w;
      y = r() * h * 0.85;
      ang = r() * Math.PI * 2;
    }
    streak.x = x;
    streak.y = y;
    streak.dx = Math.cos(ang);
    streak.dy = Math.sin(ang);
    streak.dist = (0.25 + r() * 0.5) * Math.hypot(w, h) * 0.7;
    streak.len = 70 + r() * 200;
    streak.speed = 0.07 + r() * 0.2; // fraction of the path per second
    streak.a = 0.22 + r() * 0.4;
    streak.width = 0.8 + r() * 0.8;
    streak.life = keepLife ? streak.life : -r() * 0.8; // negative = short wait before it appears
    streak.ready = true;
  }

  const planets = [
    { phase: 0.1, speed: 0.22, name: "Guernsey", fill: "#f3efe6" },
    { phase: 3.5, speed: -0.16, name: "Jersey", fill: "#e0a36a" },
  ];
  const planetR = 3.4;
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
    relayout();
  }

  // Solar system scale: 0.69 = half of the previous 1.38 (the 820px baseline stays the same).
  const SCALE = 0.69;
  const RING_KS = [0.55, 0.95, 1.35, 1.85, 2.45, 3.15];
  let layoutCy = null;

  // Lay the hero out as one block: orbits, a modest gap, headline, sentence, button,
  // centred in the space under the nav. The text block is placed with --hero-top.
  function relayout() {
    const { w, h } = size;
    const copy = section ? section.querySelector(".hero-copy") : null;
    if (!copy) return;
    const s = (Math.min(w, h) / 820) * SCALE;
    let ryMax = 0;
    for (const k of RING_KS) {
      const rx = 128 * s * k;
      if (rx > w * 0.5) continue;
      ryMax = Math.max(ryMax, rx * 0.2);
    }
    const navEl = document.getElementById("nav");
    const navH = navEl ? navEl.getBoundingClientRect().height : 100;
    const gap = w > 980 ? 40 : 32;
    const textH = copy.offsetHeight;
    const groupH = ryMax * 2 + gap + textH;
    const free = h - navH - groupH;
    const top = navH + Math.max(12, free * 0.45);
    layoutCy = top + ryMax;
    section.dataset.ringBottom = String(Math.round(top + ryMax * 2));
    section.style.setProperty("--hero-top", Math.round(top + ryMax * 2 + gap) + "px");
  }

  function ring(cx, cy, rx, ry, rot, color, width, reach, strength) {
    ctx.beginPath();
    const steps = 150;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2 + rot;
      let x = cx + Math.cos(a) * rx;
      let y = cy + Math.sin(a) * ry;
      if (pointer.on) {
        [x, y] = bend(x, y, pointer.x, pointer.y, reach, strength);
      }
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function draw(now) {
    const { w, h } = size;
    const t = reduce ? 0.6 : now * 0.001;
    // Solar system drawn at 0.69 x the 820px baseline (half of the previous 1.38).
    const s = (Math.min(w, h) / 820) * SCALE;
    const cx = w * 0.5 + (pointer.on ? (pointer.x - w * 0.5) * 0.015 : 0);
    const baseCy = layoutCy === null ? h * 0.3 : layoutCy;
    const cy = baseCy + (pointer.on ? (pointer.y - baseCy) * 0.012 : 0);
    const reach = 240 * s;
    const strength = 34 * s;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    for (const star of stars) {
      const flicker = 0.7 + Math.sin(t * 1.5 + star.tw) * 0.3;
      const tint = star.tw > 4;
      ctx.fillStyle = tint
        ? `hsla(${star.tw * 57}, 70%, 72%, ${star.a * flicker})`
        : `${IVORY} ${star.a * flicker})`;
      ctx.beginPath();
      ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const dt = Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    for (const streak of streaks) {
      if (!streak.ready) spawnStreak(streak, true);
      if (!reduce) streak.life += streak.speed * dt;
      if (streak.life > 1) spawnStreak(streak, false);
      if (streak.life < 0) continue;
      const hx = streak.x + streak.dx * streak.dist * streak.life;
      const hy = streak.y + streak.dy * streak.dist * streak.life;
      const fade = Math.sin(Math.PI * streak.life);
      const grad = ctx.createLinearGradient(hx - streak.dx * streak.len, hy - streak.dy * streak.len, hx, hy);
      grad.addColorStop(0, "rgba(255, 236, 214, 0)");
      grad.addColorStop(1, "rgba(255, 236, 214, " + streak.a * fade + ")");
      ctx.strokeStyle = grad;
      ctx.lineWidth = streak.width;
      ctx.beginPath();
      ctx.moveTo(hx - streak.dx * streak.len, hy - streak.dy * streak.len);
      ctx.lineTo(hx, hy);
      ctx.stroke();
    }

    const rings = [
      { k: 0.55, copper: false, width: 0.6, alpha: 0.2 },
      { k: 0.95, copper: true, width: 1.25, alpha: 0.95 },
      { k: 1.35, copper: false, width: 0.7, alpha: 0.28 },
      { k: 1.85, copper: true, width: 0.8, alpha: 0.38 },
      { k: 2.45, copper: false, width: 0.55, alpha: 0.16 },
      { k: 3.15, copper: false, width: 0.4, alpha: 0.1 },
    ];

    const paint = (alphaScale, bendReach, bendStrength) => {
      for (const ringSpec of rings) {
        const rx = 128 * s * ringSpec.k;
        // On narrow screens, leave out the faint outer rings that would be cut off by the edge.
        if (rx > w * 0.5) continue;
        const ry = rx * 0.2;
        const color = ringSpec.copper
          ? `${COPPER} ${ringSpec.alpha * alphaScale})`
          : `${IVORY} ${ringSpec.alpha * alphaScale})`;
        ring(
          cx,
          cy,
          rx,
          ry,
          t * (0.04 + ringSpec.k * 0.01),
          color,
          ringSpec.width,
          bendReach,
          bendStrength,
        );
      }
    };

    const horizon = cy + 18 * s;
    ctx.save();
    ctx.translate(0, horizon);
    ctx.scale(1, -0.55);
    ctx.translate(0, -horizon);
    ctx.globalAlpha = 0.45;
    paint(0.35, 0, 0);
    ctx.restore();

    paint(1, reach, strength);

    const orbitRx = 128 * s * 0.95;
    const orbitRy = orbitRx * 0.2;
    const hitR = 18;
    ctx.save();
    ctx.font = '400 13px Outfit, "Avenir Next", "Segoe UI", sans-serif';
    ctx.letterSpacing = "0.14em";
    const placed = planets.map((planet) => {
      const a = planet.phase + t * planet.speed;
      const x = cx + Math.cos(a) * orbitRx;
      const y = cy + Math.sin(a) * orbitRy;
      const width = ctx.measureText(planet.name).width;
      const gap = planetR + 12;
      const pad = 14;
      let side = x >= cx ? 1 : -1;
      if (side > 0 && x + gap + width > w - pad) side = -1;
      if (side < 0 && x - gap - width < pad) side = 1;
      const left = side > 0 ? x + gap : x - gap - width;
      return { ...planet, x, y, side, left, width };
    });
    let hovered = -1;
    let nearest = Infinity;
    if (pointer.on) {
      placed.forEach((planet, i) => {
        const dist = Math.hypot(pointer.x - planet.x, pointer.y - planet.y);
        const nearWord =
          pointer.x >= planet.left - 8 &&
          pointer.x <= planet.left + planet.width + 8 &&
          pointer.y >= planet.y - 14 &&
          pointer.y <= planet.y + 14;
        if ((dist <= hitR || nearWord) && dist < nearest) {
          nearest = dist;
          hovered = i;
        }
      });
    }
    for (const planet of placed) {
      ctx.beginPath();
      ctx.fillStyle = planet.fill;
      ctx.arc(planet.x, planet.y, planetR, 0, Math.PI * 2);
      ctx.fill();
    }
    if (hovered >= 0) {
      const planet = placed[hovered];
      ctx.textAlign = planet.side > 0 ? "left" : "right";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#f3efe6";
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 12;
      ctx.fillText(planet.name, planet.x + planet.side * (planetR + 12), planet.y);
    }
    ctx.restore();
  }

  function frame(now) {
    if (!alive) return;
    if (visible) draw(now);
    if (!reduce) raf = requestAnimationFrame(frame);
  }

  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.on = true;
    if (reduce) draw(0);
  }

  function onLeave() {
    pointer.on = false;
    if (reduce) draw(0);
  }

  resize();
  draw(0);
  if (!reduce) raf = requestAnimationFrame(frame);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const copyEl = section ? section.querySelector(".hero-copy") : null;
  if (copyEl) resizeObserver.observe(copyEl);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { relayout(); if (reduce) draw(0); });
  section?.addEventListener("pointermove", onPointer);
  section?.addEventListener("pointerleave", onLeave);

  const visibility = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0.05 },
  );
  visibility.observe(canvas);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    visibility.disconnect();
    section?.removeEventListener("pointermove", onPointer);
    section?.removeEventListener("pointerleave", onLeave);
  };
}
