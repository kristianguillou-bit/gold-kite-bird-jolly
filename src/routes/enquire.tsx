import { createFileRoute } from "@tanstack/react-router";
import { EnquireForm } from "@/components/site/enquire-form";
import { SiteFrame } from "@/components/site/frame";
import { officeEmail } from "@/lib/site";

export const Route = createFileRoute("/enquire")({
  head: () => ({
    meta: [
      { title: "Enquire — Astral" },
      {
        name: "description",
        content:
          "Write to Astral in St Peter Port. A principal reads every note. The enquiry opens in your own mail.",
      },
    ],
  }),
  component: Enquire,
});

function Enquire() {
  return (
    <SiteFrame tone="bone">
      <section className="mx-auto grid w-full max-w-6xl gap-16 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <p className="text-sm uppercase tracking-label text-quiet-ink">Enquiry</p>
          <h1 className="mt-6 font-display text-5xl leading-none">Write to the practice.</h1>
          <p className="mt-6 text-quiet-ink">
            Tell us the work, the constraint, and whether it must stay inside your walls. A short
            letter is enough.
          </p>
          <address className="mt-10 text-sm not-italic">
            <span className="block">By appointment</span>
            <span className="block">St Peter Port</span>
            <span className="block">Guernsey</span>
            <a
              className="mt-4 inline-flex min-h-11 items-center underline decoration-ink/30 underline-offset-4"
              href={`mailto:${officeEmail}`}
            >
              {officeEmail}
            </a>
          </address>
        </div>
        <div className="lg:col-span-8">
          <EnquireForm />
        </div>
      </section>
    </SiteFrame>
  );
}
