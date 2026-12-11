import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { Mark, SiteFrame } from "@/components/site/frame";
import { WindowGlow } from "@/components/site/window-glow";
import { disciplines, refusals, steps } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Astral — AI automation and data, Guernsey" },
      {
        name: "description",
        content:
          "Astral is a private practice in St Peter Port for artificial intelligence, automation, and data. The work stays with the client.",
      },
    ],
  }),
  component: Home,
});

function slug(title: string) {
  return title.toLowerCase().replaceAll(" ", "-");
}

function Home() {
  return (
    <SiteFrame>
      <section data-castle="" className="relative isolate flex h-svh min-h-[600px] items-center overflow-hidden">
        <img
          src="/images/castle-cornet-night.jpg"
          alt="Castle Cornet at dusk, St Peter Port, a pink sky and warm windows over the harbour."
          className="absolute inset-0 h-full w-full object-cover object-[68%_center]"
        />
        <WindowGlow />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/25 to-transparent" />
        <div className="absolute inset-0 bg-ink/20 sm:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16">
          <div className="hero-stage max-w-xl [text-shadow:0_1px_14px_rgb(0_0_0/0.45)]">
            <Mark hero />
            <h1 className="mt-6 font-display text-4xl leading-none font-bold tracking-tight text-bone sm:text-6xl">
              The work, carried.
              <span className="mt-2 block text-bone/85">The record, kept.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone sm:text-lg">
              Astral builds the systems that carry a firm’s work, and the estates that hold its
              record. A small practice in St Peter Port.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/enquire" className={buttonVariants({ tone: "bone" })}>
                Enquire
              </Link>
              <Link to="/practice" className={buttonVariants({ tone: "line" })}>
                The practice
              </Link>
            </div>
          </div>
        </div>
        <p className="absolute bottom-6 left-6 text-xs tracking-wide text-bone/80">
          Castle Cornet · Gary Sarre
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-16 px-6 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-7">
          <p className="max-w-xl text-lg text-bone-dim">
            Astral builds the systems that carry a firm’s work, and the estates that hold its
            record. We are a small practice in Guernsey. Clients come when the work is sensitive,
            and when a generic tool is not an answer.
          </p>
        </div>
        <ol className="flex flex-col lg:col-span-5">
          {disciplines.map((item) => (
            <li key={item.index} className="border-t border-bone/15">
              <Link
                to="/practice"
                hash={slug(item.title)}
                className="group flex items-baseline gap-6 py-5"
              >
                <span className="text-sm text-bronze tabular-nums">{item.index}</span>
                <span>
                  <span className="block font-display text-3xl leading-none transition-colors duration-200 group-hover:text-bone-dim">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-sm text-quiet">{item.lede}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-bone text-ink">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
          <p className="text-sm uppercase tracking-label text-quiet-ink">What we refuse</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-none md:text-5xl">
            Restraint is the practice.
          </h2>
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {refusals.map((item) => (
              <li key={item.title} className="border-t border-ink/15 pt-5">
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-quiet-ink">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-sm uppercase tracking-label text-bronze">An engagement</p>
        <h2 className="mt-4 max-w-xl font-display text-4xl leading-none md:text-5xl">
          How the work opens.
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.index} className="border-t border-bone/15 pt-5">
              <p className="text-sm text-bronze tabular-nums">{step.index}</p>
              <h3 className="mt-4 font-display text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm text-quiet">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-bone/15">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28">
          <blockquote className="font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:col-span-7">
            “The island is not a backdrop.”
          </blockquote>
          <div className="lg:col-span-5">
            <p className="text-bone-dim">
              Guernsey has its own parliament and its own data-protection law. The European
              Commission has found that law adequate, and said so again in 2024. Firms that already
              keep wealth, funds, and insurance here can keep their intelligence work here as well.
            </p>
            <Link
              to="/guernsey"
              className="mt-8 inline-flex min-h-11 items-center text-sm uppercase tracking-label text-bone underline decoration-bronze underline-offset-4"
            >
              Guernsey
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-bone/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between lg:py-28">
          <div>
            <p className="text-sm uppercase tracking-label text-bronze">Begin</p>
            <h2 className="mt-4 font-display text-4xl leading-none md:text-5xl">
              A note is enough.
            </h2>
            <p className="mt-4 max-w-md text-quiet">
              Tell us the work and the boundary. A principal replies from St Peter Port.
            </p>
          </div>
          <Link to="/enquire" className={buttonVariants({ tone: "bone" })}>
            Write to the practice
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
