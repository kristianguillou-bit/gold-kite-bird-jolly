import { Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { mountField } from "@/astral/field";
import { Eclipse } from "@/components/astral/eclipse";

const PRACTICES = [
  {
    id: "lumen",
    place: "lumen",
    name: "Lumen",
    kicker: "Agents",
    summary: "Software that sits with a team and finishes the work already in motion.",
    detail:
      "Briefings, follow-ups, and the tasks that pile up between meetings. Lumen stays inside the tools a company already trusts, and it can be switched off without a migration.",
  },
  {
    id: "vesper",
    place: "vesper",
    name: "Vesper",
    kicker: "Voice",
    summary: "A voice that hears the room and answers without reading from a script.",
    detail:
      "For a desk, a car, or a front door. Vesper keeps the conversation going when hands are busy and the question belongs to that place.",
  },
  {
    id: "keel",
    place: "keel",
    name: "Keel",
    kicker: "Foundation",
    summary: "Private models, memory, and the guardrails underneath both.",
    detail:
      "Retrieval, permissions, and a record of what the system was allowed to know. Keel is the layer Lumen and Vesper stand on.",
  },
] as const;

const PRINCIPLES = [
  {
    n: "01",
    title: "Long hold",
    body: "We keep what we ship. A practice is not launched and then left to drift.",
  },
  {
    n: "02",
    title: "Separate rooms",
    body: "Lumen, Vesper, and Keel each keep a name, a team, and their own clients.",
  },
  {
    n: "03",
    title: "One standard",
    body: "Data, safety, and the right to switch a system off sit with Astral.",
  },
] as const;

const MANIFESTO =
  "An orbit is a kept promise. Astral holds agents, voice, and the private layer beneath them in one gravity, so the work can grow without losing its centre.";

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="astral-word">
          {word}{" "}
        </span>
      ))}
    </>
  );
}

function SplitWords({ text, italic, start }: { text: string; italic?: boolean; start: number }) {
  const Tag = italic ? "em" : "span";
  const words = text.split(" ");
  return (
    <Tag className="astral-line">
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span className="astral-split" style={{ "--i": start + index } as CSSProperties}>
            <span>{word}</span>
          </span>
        </span>
      ))}
    </Tag>
  );
}

function Field() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return mountField(canvas, reduce);
  }, []);
  return <canvas ref={ref} className="astral-sky" aria-hidden="true" />;
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const node = ref.current;
    document.documentElement.classList.add("astral-fine");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let hot = false;
    let frame = 0;
    let running = true;
    const loop = () => {
      if (!running) return;
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (node) node.style.transform = `translate(${cx}px, ${cy}px) scale(${hot ? 1.65 : 1})`;
      frame = requestAnimationFrame(loop);
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      hot = Boolean(target?.closest("a, button, summary, input, textarea"));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("astral-fine");
    };
  }, []);
  return <div ref={ref} className="astral-cursor" aria-hidden="true" />;
}

function useAstralMotion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.getElementById("astral-hero");
    const cine = document.getElementById("astral-cine");
    const header = document.querySelector(".astral-top");
    const words = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>(".astral-word"));
    let frame = 0;
    const tick = () => {
      frame = 0;
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", y > 24);
      if (hero) {
        const progress = Math.min(1, Math.max(0, y / (hero.offsetHeight || 1)));
        hero.style.setProperty("--hp", progress.toFixed(3));
      }
      if (cine) {
        if (reduce) {
          cine.style.setProperty("--cp", "1");
        } else {
          const rect = cine.getBoundingClientRect();
          const span = Math.max(1, cine.offsetHeight - window.innerHeight);
          const progress = Math.min(1, Math.max(0, -rect.top / span));
          cine.style.setProperty("--cp", progress.toFixed(3));
        }
      }
      const edge = 76;
      const fade = 84;
      for (const word of words) {
        const top = word.getBoundingClientRect().top;
        if (top >= edge + fade) word.style.opacity = "";
        else if (top <= edge) word.style.opacity = "0";
        else word.style.opacity = ((top - edge) / fade).toFixed(3);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

function OrbitCanvas({ active }: { active: string | null }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, on: false };
    const smooth = { x: 0, y: 0, ready: false };
    let frame = 0;
    let running = true;
    let time = 0;

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.on = true;
    };

    const draw = () => {
      if (!running) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      if (!smooth.ready) {
        smooth.x = cx;
        smooth.y = cy;
        smooth.ready = true;
      }
      if (pointer.on) {
        const ease = reduce ? 1 : 0.08;
        smooth.x += (pointer.x - smooth.x) * ease;
        smooth.y += (pointer.y - smooth.y) * ease;
      }
      if (!reduce) time += 16;

      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(rect.width, rect.height) * 0.33, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(244, 239, 228, 0.16)";
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.stroke();

      parent.querySelectorAll<HTMLElement>("[data-place]").forEach((button) => {
        const box = button.getBoundingClientRect();
        const x = box.left + box.width / 2 - rect.left;
        const y = box.top + box.height / 2 - rect.top;
        const midX = (cx + x) / 2;
        const midY = (cy + y) / 2;
        const dx = (pointer.on ? smooth.x : midX) - midX;
        const dy = (pointer.on ? smooth.y : midY) - midY;
        const dist = Math.hypot(dx, dy) || 1;
        const pull = pointer.on ? Math.min(96, 2400 / dist) : 0;
        const hot = button.dataset.place === activeRef.current;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(midX + (dx / dist) * pull, midY + (dy / dist) * pull, x, y);
        ctx.strokeStyle = hot ? "rgba(201, 133, 74, 0.95)" : "rgba(244, 239, 228, 0.42)";
        ctx.lineWidth = hot ? 1.7 : 1;
        ctx.setLineDash([1.4, 8]);
        ctx.lineDashOffset = reduce ? 0 : -time / 26;
        ctx.stroke();
      });
      ctx.setLineDash([]);
      if (!reduce) frame = requestAnimationFrame(draw);
    };

    parent.addEventListener("pointermove", onPointer);
    draw();
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      parent.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="astral-orbit-canvas" aria-hidden="true" />;
}

function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / 800);
          const eased = 1 - (1 - t) ** 3;
          setShown(Math.round(value * eased));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

function ContactForm() {
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<{ name: string; stored: boolean } | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const org = String(data.get("org") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) {
      setSaved(null);
      setError("Add your name and a note.");
      return;
    }
    let stored = true;
    try {
      const key = "astral-enquiries";
      const raw = localStorage.getItem(key);
      const prior = raw ? (JSON.parse(raw) as unknown) : [];
      const list = Array.isArray(prior) ? prior : [];
      list.unshift({ name, org, message, at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(list.slice(0, 12)));
    } catch {
      stored = false;
    }
    setError("");
    setSaved({ name, stored });
    event.currentTarget.reset();
  }

  return (
    <form className="astral-form" onSubmit={onSubmit} noValidate>
      <label className="astral-field">
        Name
        <input name="name" autoComplete="name" placeholder="Your name" />
      </label>
      <label className="astral-field">
        Organisation
        <input name="org" autoComplete="organization" placeholder="Company, if you have one" />
      </label>
      <label className="astral-field">
        Note
        <textarea name="message" rows={4} placeholder="What should Astral hold?" />
      </label>
      <button className="astral-btn" type="submit">
        Keep a note
      </button>
      {error ? (
        <p className="astral-alert" role="alert">
          {error}
        </p>
      ) : null}
      {saved ? (
        <p className="astral-status" role="status">
          {saved.stored
            ? `Kept on this device, ${saved.name}. This page does not send mail.`
            : `Couldn’t store that in this browser, ${saved.name}. Nothing was sent.`}
        </p>
      ) : null}
    </form>
  );
}

function MenuMark() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
      <path d="M0 1.5h22M0 10.5h22" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function AstralSite() {
  const [phase, setPhase] = useState<"in" | "out" | "done">("in");
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const practice = PRACTICES.find((item) => item.id === active) ?? null;

  const dismiss = useCallback(() => {
    setPhase((current) => (current === "in" ? "out" : current));
  }, []);

  useEffect(() => {
    document.documentElement.classList.add("astral-on");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setPhase("done");
    return () => {
      document.documentElement.classList.remove("astral-on");
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "done") {
      document.body.style.overflow = "";
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "in") return;
    const onKey = () => dismiss();
    window.addEventListener("keydown", onKey);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return () => window.removeEventListener("keydown", onKey);
    const timer = window.setTimeout(dismiss, 1700);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, dismiss]);

  useEffect(() => {
    if (phase !== "out") return;
    const timer = window.setTimeout(() => setPhase("done"), 700);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useAstralMotion();

  useEffect(() => {
    if (!practice) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setActive(null);
      opener.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [practice]);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <div className={phase === "in" ? "astral" : "astral is-in"}>
      <Field />
      <div className="astral-ui">
        <Cursor />
        {phase !== "done" ? (
          <button
            className={phase === "out" ? "astral-intro is-out" : "astral-intro"}
            type="button"
            onClick={dismiss}
            aria-label="Enter Astral"
          >
            <Eclipse id="intro" className="astral-eclipse" />
            <span className="astral-intro-mark" aria-hidden="true">
              Astral
            </span>
          </button>
        ) : null}

        <a className="astral-skip" href="#content">
          Skip to content
        </a>

        <header className="astral-top">
          <nav className="astral-nav" aria-label="Astral">
            <a href="#practices">Practices</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </nav>
          <details className="astral-menu" ref={menuRef}>
            <summary aria-label="Menu">
              <MenuMark />
            </summary>
            <div className="astral-menu-panel">
              <a href="#practices" onClick={closeMenu}>
                Practices
              </a>
              <a href="#studio" onClick={closeMenu}>
                Studio
              </a>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
              <Link to="/" onClick={closeMenu}>
                Lessons
              </Link>
            </div>
          </details>
          <a className="astral-logo" href="#astral-hero">
            Astral
            <small>Ai</small>
          </a>
          <Link to="/" className="astral-lessons">
            Lessons
          </Link>
        </header>

        <section className="astral-hero" id="astral-hero" aria-label="Astral">
          <div className="astral-hero-eclipse">
            <Eclipse id="hero" className="astral-eclipse" />
          </div>
          <div className="astral-hero-veil" />
          <div className="astral-hero-copy">
            <p className="astral-k">Applied intelligence</p>
            <h1>
              <SplitWords text="Where the work" start={0} />
              <SplitWords text="finds its star." italic start={3} />
            </h1>
            <p className="astral-hero-sub">
              Three practices in one studio. Move, and the light in the field bends.
            </p>
            <div className="astral-hero-cta">
              <a className="astral-btn" href="#practices">
                Enter the field
              </a>
            </div>
          </div>
          <a className="astral-cue" href="#manifesto">
            <span>Discover</span>
            <i />
          </a>
        </section>

        <main id="content">
          <section className="astral-section" id="manifesto">
            <div className="astral-narrow">
              <p className="astral-k">The studio</p>
              <p className="astral-lead">
                <Words text={MANIFESTO} />
              </p>
            </div>
          </section>

          <section className="astral-cine" id="astral-cine" aria-label="Astral, held in view">
            <div className="astral-cine-pin">
              <svg className="astral-cine-ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="46" pathLength="1" />
              </svg>
              <p className="astral-cine-word">Astral</p>
              <div className="astral-cine-copy">
                <p className="astral-k">Held in view</p>
                <p>At the centre, one habit: listen, build, keep.</p>
              </div>
            </div>
          </section>

          <section className="astral-section" id="practices">
            <div className="astral-wrap">
              <div className="astral-sec-h">
                <h2>Practices</h2>
                <p className="astral-k">Three bodies, one centre</p>
              </div>
              <p className="astral-hint">
                <span className="astral-hint-fine">Move the cursor. Gravity bends the light.</span>
                <span className="astral-hint-coarse">Touch a practice. Gravity bends the light.</span>
              </p>
              <div className="astral-orbit">
                <OrbitCanvas active={active} />
                <Eclipse id="orbit" className="astral-orbit-core" />
                {PRACTICES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="astral-body"
                    data-place={item.place}
                    aria-pressed={active === item.id}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setActive((current) => (current === item.id ? null : item.id));
                    }}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="astral-fiche" aria-live="polite">
                {practice ? (
                  <>
                    <p className="astral-k">{practice.kicker}</p>
                    <h3>{practice.name}</h3>
                    <p>
                      <Words text={practice.detail} />
                    </p>
                    <button
                      ref={closeRef}
                      className="astral-text-btn"
                      type="button"
                      onClick={() => {
                        setActive(null);
                        opener.current?.focus();
                      }}
                    >
                      Close
                    </button>
                  </>
                ) : (
                  <p>Choose a practice and the light draws toward it.</p>
                )}
              </div>
              <ul className="astral-cards">
                {PRACTICES.map((item) => (
                  <li key={item.id}>
                    <p className="astral-k">{item.kicker}</p>
                    <h3>{item.name}</h3>
                    <p>
                      <Words text={item.summary} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="astral-figures">
            <div>
              <strong>
                <CountUp value={3} />
              </strong>
              <span className="astral-k">Practices</span>
            </div>
            <div>
              <strong>Live</strong>
              <span className="astral-k">Drawn in the browser</span>
            </div>
            <div>
              <strong>Yours</strong>
              <span className="astral-k">Notes stay on this device</span>
            </div>
          </div>

          <section className="astral-section" id="principles" aria-labelledby="astral-principles">
            <div className="astral-wrap">
              <div className="astral-sec-h">
                <h2 id="astral-principles">How we hold it</h2>
              </div>
              <ol className="astral-principles">
                {PRINCIPLES.map((item) => (
                  <li key={item.n}>
                    <span className="astral-k">{item.n}</span>
                    <h3>{item.title}</h3>
                    <p>
                      <Words text={item.body} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="astral-section" id="studio">
            <div className="astral-narrow">
              <p className="astral-k">The instrument</p>
              <h2>Drawn while you watch.</h2>
              <p className="astral-prose">
                <Words text="This page is the studio’s own field. The stars, the eclipse, and the bend in the light are rendered live. Nothing here is a video of a sky." />
              </p>
              <a className="astral-btn" href="#contact">
                Write to the studio
              </a>
            </div>
          </section>

          <section className="astral-section" id="contact">
            <div className="astral-wrap astral-contact">
              <div>
                <p className="astral-k">Contact</p>
                <h2>A note for Astral.</h2>
                <p className="astral-prose">
                  <Words text="For partners and teams. Name Lumen, Vesper, or Keel if the note belongs to one room." />
                </p>
              </div>
              <ContactForm />
            </div>
          </section>
        </main>

        <footer className="astral-footer">
          <Eclipse id="footer" className="astral-footer-eclipse" />
          <p className="astral-logo astral-footer-logo">
            Astral
            <small>Ai</small>
          </p>
          <p className="astral-tagline">Where the work finds its star.</p>
          <div className="astral-foot-links">
            <a href="#practices">Practices</a>
            <a href="#contact">Contact</a>
            <Link to="/">Return to lessons</Link>
          </div>
          <p className="astral-fine">The lesson path is a separate page and stays as it is.</p>
        </footer>
      </div>
    </div>
  );
}
