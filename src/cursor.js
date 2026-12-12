export function mountCursor() {
  const fine = window.matchMedia("(pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduce) return () => {};

  document.body.classList.add("has-cursor");
  const root = document.createElement("div");
  root.className = "cursor";
  root.setAttribute("aria-hidden", "true");
  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  root.append(ring, dot);
  document.body.append(root);

  const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const pos = { ...target };
  const prev = { ...target };
  let pressed = false;
  let over = false;
  let alive = true;
  let raf = 0;

  function frame() {
    if (!alive) return;
    pos.x += (target.x - pos.x) * 0.16;
    pos.y += (target.y - pos.y) * 0.16;
    const dx = pos.x - prev.x;
    const dy = pos.y - prev.y;
    const speed = Math.hypot(dx, dy);
    const stretch = Math.min(1, speed / 40);
    const angle = Math.atan2(dy, dx);
    prev.x = pos.x;
    prev.y = pos.y;

    dot.style.transform = `translate(${target.x}px, ${target.y}px) translate(-50%, -50%) scale(${pressed ? 0.5 : over ? 0.5 : 1})`;
    const grow = pressed ? 0.78 : over ? 1.9 : 1;
    const sx = grow * (1 + stretch * 0.35);
    const sy = grow * (1 - stretch * 0.2);
    ring.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%) rotate(${angle}rad) scale(${sx}, ${sy})`;
    ring.classList.toggle("is-hot", over);
    raf = requestAnimationFrame(frame);
  }

  function move(event) {
    target.x = event.clientX;
    target.y = event.clientY;
    const hit = event.target instanceof Element ? event.target.closest("a, button, summary") : null;
    over = Boolean(hit);
    root.classList.add("is-on");
  }

  function down() {
    pressed = true;
  }

  function up() {
    pressed = false;
  }

  function leave() {
    root.classList.remove("is-on");
  }

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerdown", down);
  window.addEventListener("pointerup", up);
  document.addEventListener("pointerleave", leave);
  raf = requestAnimationFrame(frame);

  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    root.remove();
    document.body.classList.remove("has-cursor");
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerdown", down);
    window.removeEventListener("pointerup", up);
    document.removeEventListener("pointerleave", leave);
  };
}
