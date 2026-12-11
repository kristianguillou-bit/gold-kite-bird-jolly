import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { SiteFrame } from "@/components/site/frame";
import { disciplines } from "@/lib/site";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "The practice — Astral" },
      {
        name: "description",
        content:
          "Four disciplines: automation, data estates, judgment beside a model, and stewardship. The client keeps the system.",
      },
    ],
  }),
  component: Practice,
});

function slug(title: string) {
  return title.toLowerCase().replaceAll(" ", "-");
}

function Practice() {
  return (
    <SiteFrame>
      <section className="mx-auto w-full max-w-6xl px-6 py-20 lg:py-28">
        <p className="text-sm uppercase tracking-label text-bronze">The practice</p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl leading-none md:text-6xl">
          Four disciplines. Nothing else on the letterhead.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-bone-dim">
          We design automations that carry the work, estates that hold the record, and models that
          sit beside a human decision. After the build, we stay only if you ask us to.
        </p>
      </section>

      {disciplines.map((item) => (
        <section
          key={item.index}
          id={slug(item.title)}
          className="scroll-mt-28 border-t border-bone/15"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-4">
              <p className="text-sm text-bronze tabular-nums">{item.index}</p>
              <h2 className="mt-4 font-display text-4xl leading-none md:text-5xl">{item.title}</h2>
              <p className="mt-4 text-bone-dim">{item.lede}</p>
            </div>
            <div className="flex flex-col gap-8 lg:col-span-8">
              <p className="text-lg">{item.summary}</p>
              <ul className="flex flex-col">
                {item.work.map((line) => (
                  <li key={line} className="border-t border-bone/15 py-4 text-bone-dim">
                    {line}
                  </li>
                ))}
              </ul>
              <p className="border-l border-bronze pl-5 text-bone">{item.remains}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="border-t border-bone/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl leading-none">If the work fits, write.</h2>
            <p className="mt-4 max-w-md text-quiet">
              If it does not, we will say so in the first conversation.
            </p>
          </div>
          <Link to="/enquire" className={buttonVariants({ tone: "bone" })}>
            Enquire
          </Link>
        </div>
      </section>
    </SiteFrame>
  );
}
