// Infinity Gardens: estimated annual cost of the administrator role.
// Guernsey 2026 rates: employer Class 1 social security 7.1%, Secondary Pensions minimum employer contribution 1%.
const SS_RATE = 0.071;
const PENSION_RATE = 0.01;
const WEEKS = 52;

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = (n) => gbp.format(n);

export function mountSavings(root) {
  const form = root.querySelector(".savings-controls");
  const q = (sel) => root.querySelector(sel);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  form.addEventListener("submit", (e) => e.preventDefault());

  const read = () => {
    const hours = Number(form.elements.hours.value);
    const rate = Number(form.elements.rate.value);
    const admins = Number(form.elements.admins.value);
    const otherOn = form.elements.other.checked;
    const otherEach = Math.max(0, Number(form.elements.otherAmount.value) || 0);
    const wage = hours * rate * WEEKS * admins;
    const ss = form.elements.ss.checked ? wage * SS_RATE : 0;
    const pension = form.elements.pension.checked ? wage * PENSION_RATE : 0;
    const other = otherOn ? otherEach * admins : 0;
    return { hours, rate, admins, otherOn, wage, ss, pension, other, total: wage + ss + pension + other };
  };

  let shown = 0;
  let frame = 0;
  const totalEl = q("[data-total]");
  const animateTo = (target) => {
    cancelAnimationFrame(frame);
    if (reduce) { shown = target; totalEl.textContent = money(target); return; }
    const from = shown;
    const start = performance.now();
    const dur = 650;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      shown = from + (target - from) * e;
      totalEl.textContent = money(shown);
      if (t < 1) frame = requestAnimationFrame(step);
      else { shown = target; totalEl.textContent = money(target); }
    };
    frame = requestAnimationFrame(step);
  };

  const render = (animate) => {
    const v = read();
    q('[data-out="hours"]').textContent = String(v.hours);
    q('[data-out="rate"]').textContent = money(v.rate);
    q('[data-out="admins"]').textContent = String(v.admins);
    q("[data-other-field]").hidden = !v.otherOn;

    q('[data-val="wage"]').textContent = money(v.wage);
    q('[data-val="ss"]').textContent = money(v.ss);
    q('[data-val="pension"]').textContent = money(v.pension);
    q('[data-val="other"]').textContent = money(v.other);
    q('[data-val="total"]').textContent = money(v.total);
    q("[data-month]").textContent = money(v.total / 12);

    const plural = v.admins > 1 ? " × " + v.admins + " administrators" : "";
    q('[data-note="wage"]').textContent = v.hours + "h × " + money(v.rate) + " × 52 weeks" + plural;
    q('[data-note="other"]').textContent = "your estimate" + plural;

    q('[data-row="ss"]').classList.toggle("is-off", !form.elements.ss.checked);
    q('[data-row="pension"]').classList.toggle("is-off", !form.elements.pension.checked);
    q('[data-row="other"]').hidden = !v.otherOn;

    const base = v.total || 1;
    for (const k of ["wage", "ss", "pension", "other"]) {
      q('[data-seg="' + k + '"]').style.width = ((v[k] / base) * 100).toFixed(2) + "%";
    }

    for (const name of ["hours", "rate", "admins"]) {
      const el = form.elements[name];
      const pct = ((Number(el.value) - Number(el.min)) / (Number(el.max) - Number(el.min))) * 100;
      el.style.setProperty("--fill", pct.toFixed(2) + "%");
    }

    if (animate) animateTo(v.total);
    else { shown = v.total; totalEl.textContent = money(v.total); }
  };

  form.addEventListener("input", () => render(true));
  form.addEventListener("change", () => render(true));
  render(false);

  // Count up once when the section first scrolls into view.
  if (!reduce && "IntersectionObserver" in window) {
    const target = read().total;
    shown = 0;
    totalEl.textContent = money(0);
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        animateTo(read().total);
      }
    }, { threshold: 0.25 });
    io.observe(root);
    void target;
  }
}
