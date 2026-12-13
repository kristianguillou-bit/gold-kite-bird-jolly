// Astral sun: three.js port of the sun from the Singularity Group B.V. site.
// Sun shaders and scene recovered from singularitygroup.nl with the owner's permission.
// Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL). See ./singularity/sun/sun.js.
import * as THREE from "three";
import { createSun } from "./singularity/sun/sun.js";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function mountSun(canvas, { onFrame } = {}) {
  if (!hasWebGL()) {
    document.documentElement.classList.add("no-webgl");
    return () => {};
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const section = canvas.closest("section");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    document.documentElement.classList.add("no-webgl");
    return () => {};
  }
  renderer.autoClear = false;
  renderer.setClearColor(0x000000, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const sun = createSun(THREE, renderer, { mobile });
  const centre = new THREE.Vector3();
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let width = 1;
  let height = 1;
  let inView = false;
  let firstSeen = 0;
  let raf = 0;
  let last = performance.now();
  let clock = 20; // start a little way into the animation so the prominences are already up

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    sun.resize();
    if (reduce) draw(0);
  }

  function draw(dt) {
    if (!reduce) clock += dt;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
    // Ease the camera in a little when the section first comes into view (the original eases in over ~12 s).
    const since = firstSeen ? (performance.now() - firstSeen) / 1000 : 0;
    const k = reduce ? 1 : Math.min(1, since / 6);
    const ease = 1 - Math.pow(1 - k, 3);
    // Portrait screens use a wider lens, so pull the camera back to keep the sun about the size Astral's old one was.
    const approach = width < height ? -0.1 + 0.32 * ease : 0.6 + 0.32 * ease;
    sun.update(clock, { approach, pointerX: pointer.x, pointerY: pointer.y, aspect: width / height });
    renderer.clear();
    renderer.render(sun.scene, sun.camera);
    if (onFrame) {
      // Project the sun's disc (radius 10 at the origin) into CSS pixels for the logo layer.
      centre.set(0, 0, 0).project(sun.camera);
      const dist = sun.camera.position.length();
      const half = Math.tan(THREE.MathUtils.degToRad(sun.camera.fov) / 2);
      const radius = (Math.tan(Math.asin(Math.min(0.99, 10 / dist))) / half) * (height / 2);
      onFrame(((centre.x + 1) / 2) * width, ((1 - centre.y) / 2) * height, radius);
    }
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    draw(dt);
    schedule();
  }

  function schedule() {
    if (reduce || raf || !inView || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();
  draw(0);

  const visibility = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !firstSeen) firstSeen = performance.now();
      if (inView) schedule();
    },
    { threshold: 0.02 },
  );
  visibility.observe(canvas);
  const onVisibility = () => schedule();
  document.addEventListener("visibilitychange", onVisibility);

  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.tx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.ty = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  }
  function onLeave() {
    pointer.tx = 0;
    pointer.ty = 0;
  }
  section?.addEventListener("pointermove", onPointer);
  section?.addEventListener("pointerleave", onLeave);

  return () => {
    cancelAnimationFrame(raf);
    resizeObserver.disconnect();
    visibility.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    section?.removeEventListener("pointermove", onPointer);
    section?.removeEventListener("pointerleave", onLeave);
    sun.dispose();
    renderer.dispose();
  };
}
