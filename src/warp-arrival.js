// Light-speed arrival played once per session, right after the Astral intro.
// Warp effect recovered from the Singularity Group B.V. site with the owner's permission.
// Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL). See ./singularity/warp/warp.js.
import * as THREE from "three";
import { createWarp } from "./singularity/warp/warp.js";

const KEY = "astral-warp-seen";
const DURATION = 2400;

function smooth(t) {
  t = Math.min(1, Math.max(0, t));
  return t * t * (3 - 2 * t);
}

/**
 * Plays the warp in 'arrive' mode (full light speed, then slowing into the page).
 * Returns false (and does nothing) for reduced motion, a repeat visit in this session, or no WebGL.
 * onReveal fires about halfway through, when the page content should start to appear.
 */
export function playArrivalWarp({ onReveal, onDone } = {}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    if (sessionStorage.getItem(KEY) === "1") return false;
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* storage blocked: still play */
  }

  const mobile = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  const canvas = document.createElement("canvas");
  canvas.className = "warp";
  canvas.setAttribute("aria-hidden", "true");

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch {
    return false;
  }
  document.body.appendChild(canvas);
  renderer.autoClear = false;
  renderer.setClearColor(0x000000, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const warp = createWarp(THREE, renderer, { mobile });
  let revealed = false;
  let finished = false;
  let raf = 0;
  let last = performance.now();
  const t0 = last;

  const reveal = () => {
    if (revealed) return;
    revealed = true;
    onReveal?.();
  };

  function cleanup() {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    skipEvents.forEach((name) => window.removeEventListener(name, skip, true));
    warp.dispose();
    renderer.dispose();
    canvas.remove();
  }

  function finish(fade) {
    if (finished) return;
    finished = true;
    reveal();
    if (fade) {
      canvas.style.transition = "opacity 0.35s ease";
      canvas.style.opacity = "0";
      window.setTimeout(cleanup, 380);
    } else {
      cleanup();
    }
    onDone?.();
  }

  function skip() {
    finish(true);
  }

  function onResize() {
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    warp.resize();
  }

  function frame(now) {
    if (finished) return;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    const f = (now - t0) / DURATION;
    if (f >= 0.45) reveal();
    warp.update(dt, { aspect: window.innerWidth / window.innerHeight });
    canvas.style.opacity = String(1 - smooth((f - 0.5) / 0.5));
    if (!document.hidden) {
      renderer.clear();
      warp.render();
    }
    if (f >= 1) {
      finish(false);
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  warp.start({ duration: DURATION, mode: "arrive" });
  window.addEventListener("resize", onResize);
  const skipEvents = ["pointerdown", "wheel", "touchstart", "keydown", "scroll"];
  // Wait a moment so the click that dismissed the intro doesn't also skip the warp.
  window.setTimeout(() => {
    if (!finished) skipEvents.forEach((name) => window.addEventListener(name, skip, { capture: true, passive: true }));
  }, 300);
  raf = requestAnimationFrame(frame);
  return true;
}
