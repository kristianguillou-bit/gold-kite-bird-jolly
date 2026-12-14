// Accessible "Projects" drop-down in the top navigation: click/tap, hover on desktop, keyboard.
export function mountNavMenus() {
  const hoverMq = window.matchMedia("(hover: hover) and (min-width: 981px)");
  document.querySelectorAll("[data-nav-drop]").forEach((drop) => {
    const btn = drop.querySelector(".nav-drop-btn");
    const menu = drop.querySelector(".nav-menu");
    if (!btn || !menu) return;
    const links = () => [...menu.querySelectorAll("a")];
    let hoverOpened = false;
    let timer = 0;

    const set = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
      if (!open) hoverOpened = false;
    };

    btn.addEventListener("click", () => {
      if (hoverOpened) {
        hoverOpened = false; // opened by hover: a click keeps it open
        return;
      }
      set(menu.hidden);
    });

    btn.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        set(true);
        links()[0]?.focus();
      }
    });

    menu.addEventListener("keydown", (event) => {
      const items = links();
      const i = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        items[(i + 1) % items.length]?.focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (i <= 0) btn.focus();
        else items[i - 1]?.focus();
      }
    });

    drop.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        set(false);
        btn.focus();
      }
    });

    drop.addEventListener("focusout", (event) => {
      if (!drop.contains(event.relatedTarget)) set(false);
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) set(false);
    });

    drop.addEventListener("mouseenter", () => {
      if (!hoverMq.matches) return;
      window.clearTimeout(timer);
      if (menu.hidden) {
        set(true);
        hoverOpened = true;
      }
    });
    drop.addEventListener("mouseleave", () => {
      if (!hoverMq.matches) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => set(false), 180);
    });

    document.addEventListener("pointerdown", (event) => {
      if (!drop.contains(event.target)) set(false);
    });
  });
}
