import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { nav, officeEmail, practiceName } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteFrame({
  tone = "ink",
  children,
}: {
  tone?: "ink" | "bone";
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col",
        tone === "bone" ? "stationery bg-bone text-ink" : "bg-ink text-bone",
      )}
    >
      <Header />
      <main id="content" className="page-enter flex-1">
        {children}
      </main>
      <Footer tone={tone} />
    </div>
  );
}

function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const hasOpened = useRef(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      hasOpened.current = true;
      firstLink.current?.focus();
      return;
    }
    if (hasOpened.current) menuButton.current?.focus();
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-bone/15 bg-ink text-bone">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-6 focus:z-50 focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="relative z-40 mx-auto flex min-h-20 w-full max-w-6xl items-center justify-between gap-6 px-6">
        <Link to="/" aria-label="Astral home" className="group flex items-center gap-3">
          <span aria-hidden="true" className="size-2 rotate-45 bg-bronze" />
          <span>
            <span className="block font-display text-2xl leading-none">{practiceName}</span>
            <span className="mt-1 block text-xs uppercase tracking-label text-quiet">
              St Peter Port
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-sm uppercase tracking-label transition-colors duration-200",
                pathname === item.to
                  ? "text-bone underline decoration-bronze underline-offset-4"
                  : "text-quiet hover:text-bone",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButton}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm uppercase tracking-label text-bone md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="site-menu"
        className={cn(
          "fixed inset-0 z-30 bg-ink px-6 pt-28 transition-opacity duration-200 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        inert={!open ? true : undefined}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col">
          {nav.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              ref={index === 0 ? firstLink : undefined}
              className="border-b border-bone/15 py-5 font-display text-4xl text-bone"
              tabIndex={open ? 0 : -1}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer({ tone }: { tone: "ink" | "bone" }) {
  const quiet = tone === "bone" ? "text-quiet-ink" : "text-quiet";
  const line = tone === "bone" ? "border-ink/15" : "border-bone/15";

  return (
    <footer className={cn("border-t", line)}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl leading-none">{practiceName}</p>
          <p className={cn("mt-3 max-w-sm text-sm", quiet)}>
            A private practice for artificial intelligence, automation, and data.
          </p>
        </div>
        <div className={cn("text-sm", quiet)}>
          <p>By appointment</p>
          <p>St Peter Port, Guernsey</p>
          <p className="mt-3">
            <a
              className="underline decoration-current/30 underline-offset-4 transition-colors duration-200 hover:decoration-current"
              href={`mailto:${officeEmail}`}
            >
              {officeEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function NotFoundView() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-24">
      <p className="text-sm uppercase tracking-label text-bronze">04</p>
      <h1 className="font-display text-5xl leading-none text-bone md:text-6xl">
        This page is not on the letterhead.
      </h1>
      <p className="max-w-xl text-quiet">The practice keeps a short site. The work is elsewhere.</p>
      <Link
        to="/"
        className="inline-flex min-h-11 w-fit items-center text-sm uppercase tracking-label text-bone underline decoration-bronze underline-offset-4"
      >
        Return home
      </Link>
    </section>
  );
}
