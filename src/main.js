import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "./style.css";
import { mountHero } from "./hero.js";
import { mountGroupe } from "./groupe.js";
import { mountCursor } from "./cursor.js";
import { mountDrift, mountFolio, mountNebula, mountSky } from "./scenes.js";
import { mountSun } from "./sun3d.js";
import { mountSunTools } from "./sun-tools.js";
import { playArrivalWarp } from "./warp-arrival.js";
import { mountNavMenus } from "./nav-menu.js";

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const intro = document.querySelector("#intro");
const nav = document.querySelector("#nav");
const heroCanvas = document.querySelector("#hero-canvas");
const groupeCanvas = document.querySelector("#groupe-canvas");
const groupe = document.querySelector("#groupe");

if (heroCanvas) mountHero(heroCanvas);
if (groupeCanvas && groupe) mountGroupe(groupeCanvas, groupe);
const sky = document.querySelector("#sky");
const sunCanvas = document.querySelector("#sun-canvas");
const driftCanvas = document.querySelector("#drift-canvas");
const nebulaCanvas = document.querySelector("#nebula-canvas");
if (sky) mountSky(sky);
if (sunCanvas) {
  const tools = mountSunTools(sunCanvas.closest("section"));
  mountSun(sunCanvas, { onFrame: tools.update });
}
if (driftCanvas) mountDrift(driftCanvas);
if (nebulaCanvas) mountNebula(nebulaCanvas);
document.querySelectorAll(".folio-canvas").forEach((canvas) => mountFolio(canvas));
mountCursor();
mountNavMenus();

const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const note = document.querySelector("#form-note");
  const data = new FormData(contactForm);
  if (String(data.get("company") || "").trim()) return;
  if (!contactForm.reportValidity()) return;
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const href = `mailto:kristian@astralAI.co.uk?subject=${encodeURIComponent("A job for Astral")}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  if (note) {
    note.textContent = "Your mail app should open with a note to kristian@astralAI.co.uk.";
  }
});

let leaving = false;

function dismissIntro() {
  if (!intro || leaving) return;
  leaving = true;
  document.body.classList.remove("is-intro");
  const ready = () => document.body.classList.add("is-ready");
  // Light-speed arrival (once per session); the page content appears as it slows down.
  if (!playArrivalWarp({ onReveal: ready })) ready();
  intro.classList.add("is-leaving");
  const done = () => intro.remove();
  intro.addEventListener("transitionend", done, { once: true });
  window.setTimeout(done, 1000);
}

function armIntro() {
  if (!intro || reduce) {
    intro?.remove();
    document.body.classList.add("is-ready");
    if (groupe) groupe.classList.add("is-in");
    return;
  }
  document.body.classList.add("is-intro");
  intro.addEventListener("pointerdown", dismissIntro);
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const capped = Promise.race([
    fonts,
    new Promise((resolve) => window.setTimeout(resolve, 1600)),
  ]);
  capped.then(() => window.setTimeout(dismissIntro, 1100));
}

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) dismissIntro();
});

window.addEventListener(
  "scroll",
  () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 20);
  },
  { passive: true },
);

const sections = [...document.querySelectorAll("main > section")];
const navLinks = [...document.querySelectorAll(".nav-links > a, .nav-links .nav-drop-btn")];

if (sections.length && "IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-here", (link.getAttribute("href") || link.dataset.target) === `#${visible.target.id}`);
      });
    },
    { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
  );
  sections.forEach((section) => spy.observe(section));
}

const reveals = [...document.querySelectorAll(".reveal")];
if (reduce || !("IntersectionObserver" in window)) {
  reveals.forEach((node) => node.classList.add("is-in"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );
  reveals.forEach((node) => revealObserver.observe(node));
}

armIntro();
