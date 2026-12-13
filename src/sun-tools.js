// Tool logos floating over the 3D sun (Astral). They follow the sun's projected disc,
// drift gently, and ease away from the mouse when you hover over the sun.
export function mountSunTools(section) {
  const layer = section?.querySelector(".sun-tools");
  if (!layer) return () => {};
  const items = [...layer.querySelectorAll(".tool")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const n = items.length;
  const state = items.map((el, i) => ({
    el,
    angle: -Math.PI / 2 + (i / n) * Math.PI * 2,
    depth: 0.6 + ((i * 37) % 10) / 12,
    phase: i * 1.7,
    x: 0,
    y: 0,
  }));
  const pointer = { x: 0, y: 0, on: false };
  let last = performance.now();
  let time = 0;

  function onMove(event) {
    const rect = section.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.on = true;
  }
  function onLeave() {
    pointer.on = false;
  }
  if (canHover && !reduce) {
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
  }

  // Called by the sun renderer every frame with the sun's disc in CSS pixels.
  function update(cx, cy, r) {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) time += dt;
    layer.style.setProperty("--sun-r", r.toFixed(1) + "px");
    const ease = reduce ? 1 : Math.min(1, dt * 5);
    for (const s of state) {
      const bx = cx + Math.cos(s.angle) * r * 0.52;
      const by = cy + Math.sin(s.angle) * r * 0.52;
      let tx = 0;
      let ty = 0;
      if (!reduce) {
        // gentle idle drift (always on; the only motion on touch screens)
        tx += Math.sin(time * 0.45 + s.phase) * r * 0.035;
        ty += Math.cos(time * 0.37 + s.phase * 1.3) * r * 0.035;
        if (pointer.on) {
          // parallax with the mouse
          tx += ((pointer.x - cx) / r) * r * 0.06 * s.depth;
          ty += ((pointer.y - cy) / r) * r * 0.06 * s.depth;
          // ease away from the cursor when it gets close
          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          const reach = r * 0.42;
          if (d < reach) {
            const push = Math.pow(1 - d / reach, 2) * r * 0.2;
            tx += (dx / d) * push;
            ty += (dy / d) * push;
          }
        }
        // keep every logo inside the disc
        const ox = bx + tx - cx;
        const oy = by + ty - cy;
        const od = Math.hypot(ox, oy);
        const max = r * 0.72;
        if (od > max) {
          tx -= (ox / od) * (od - max);
          ty -= (oy / od) * (od - max);
        }
      }
      s.x += (tx - s.x) * ease;
      s.y += (ty - s.y) * ease;
      s.el.style.transform =
        "translate3d(" + (bx + s.x).toFixed(1) + "px," + (by + s.y).toFixed(1) + "px,0) translate(-50%,-50%)";
    }
    layer.classList.add("is-placed");
  }

  return {
    update,
    destroy() {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    },
  };
}
