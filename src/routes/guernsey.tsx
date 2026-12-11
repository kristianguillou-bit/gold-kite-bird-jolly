import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { SiteFrame } from "@/components/site/frame";
import { islandFacts } from "@/lib/site";

export const Route = createFileRoute("/guernsey")({
  head: () => ({
    meta: [
      { title: "Guernsey — Astral" },
      {
        name: "description",
        content:
          "Why Astral sits in St Peter Port: the Bailiwick’s data-protection law, EU and UK adequacy, and a practice beside the island’s fiduciary houses.",
      },
    ],
  }),
  component: Guernsey,
});

function Guernsey() {
  return (
    <SiteFrame>
      <section className="mx-auto grid w-full max-w-6xl gap-16 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <p className="text-sm uppercase tracking-label text-bronze">The island</p>
          <h1 className="mt-6 font-display text-5xl leading-none md:text-6xl">
            Guernsey is the reason the practice is here.
          </h1>
          <div className="mt-10 flex max-w-xl flex-col gap-6 text-bone-dim">
            <p>
              The Bailiwick is a Crown Dependency. It is not part of the United Kingdom, and it is
              not part of the European Union. It has its own parliament — the States of Guernsey —
              and its own law for the protection of personal data.
            </p>
            <p>
              That law is the Data Protection (Bailiwick of Guernsey) Law, 2017. The European
              Commission has found the Bailiwick adequate for transfers of personal data from the
              Union, and confirmed the finding in its 2024 review. The United Kingdom treats the
              Bailiwick as adequate as well. The Office of the Data Protection Authority supervises
              the regime.
            </p>
            <p>
              For a fiduciary house, a fund manager, a captive, or a family office already working
              on the island, this is familiar ground. The intelligence work can sit under a regime
              their counsel already knows, in the same hour as London.
            </p>
          </div>
        </div>
        <dl className="flex flex-col lg:col-span-5 lg:pt-16">
          {islandFacts.map((fact) => (
            <div key={fact.term} className="border-t border-bone/15 py-5">
              <dt className="text-sm uppercase tracking-label text-bronze">{fact.term}</dt>
              <dd className="mt-3 text-bone-dim">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-bone text-ink">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="text-sm uppercase tracking-label text-quiet-ink">Beside, not instead</p>
            <h2 className="mt-4 font-display text-4xl leading-none md:text-5xl">
              We are not the institution. We build for it.
            </h2>
          </div>
          <div className="flex flex-col gap-6 text-quiet-ink">
            <p>
              Astral is a technology practice. We are not a licensed fiduciary. We do not offer
              financial, legal, or investment advice, and we do not hold client money.
            </p>
            <p>
              The houses we sit beside already carry those duties: trust companies, fund managers,
              insurance managers, family offices, and operating companies that want the work done
              on the island rather than exported to a platform they do not control.
            </p>
            <p>
              What we take on is the system — the automation, the estate, the model beside a
              decision — and the discipline of keeping it explainable.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl leading-none">Come to St Peter Port.</h2>
            <p className="mt-4 max-w-md text-quiet">
              By appointment, or on a private call if you are elsewhere. The reply still comes from
              here.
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
