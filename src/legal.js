import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/outfit/300.css";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "./style.css";
import { mountCursor } from "./cursor.js";
import { mountNavMenus } from "./nav-menu.js";

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});

document.body.classList.add("is-ready");
mountCursor();
mountNavMenus();

const nav = document.querySelector("#nav");
window.addEventListener(
  "scroll",
  () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 20);
  },
  { passive: true },
);

const savings = document.querySelector("[data-savings]");
if (savings) import("./savings.js").then((m) => m.mountSavings(savings));
