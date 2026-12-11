import { useEffect, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { interests, officeEmail, type InterestId } from "@/lib/site";
import { cn } from "@/lib/utils";

const interestIds = interests.map((item) => item.id) as [InterestId, ...InterestId[]];

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Add your name."),
  firm: z.string().trim().min(2, "Add the firm."),
  role: z.string().trim().min(2, "Add your role."),
  email: z
    .string()
    .trim()
    .min(1, "Add an email.")
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "That email does not look complete."),
  interest: z.enum(interestIds, "Choose what we should discuss."),
  note: z
    .string()
    .trim()
    .min(24, "A few sentences help us prepare — a constraint, a deadline, a boundary."),
});

type Enquiry = z.infer<typeof enquirySchema>;
type Draft = Omit<Enquiry, "interest"> & { interest: InterestId | "" };
type Field = keyof Draft;
type Errors = Partial<Record<Field, string>>;

const empty: Draft = {
  name: "",
  firm: "",
  role: "",
  email: "",
  interest: "",
  note: "",
};

const fieldOrder: Field[] = ["name", "firm", "role", "email", "interest", "note"];

function interestLabel(id: InterestId) {
  return interests.find((item) => item.id === id)?.label ?? id;
}

function mailtoHref(enquiry: Enquiry) {
  const subject = `Enquiry from ${enquiry.firm}`;
  const body = [
    `Name: ${enquiry.name}`,
    `Firm: ${enquiry.firm}`,
    `Role: ${enquiry.role}`,
    `Email: ${enquiry.email}`,
    `Subject: ${interestLabel(enquiry.interest)}`,
    "",
    enquiry.note,
  ].join("\n");
  return `mailto:${officeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function EnquireForm() {
  const [values, setValues] = useState<Draft>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState<Enquiry | null>(null);
  const readyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    readyRef.current?.scrollIntoView({ block: "start" });
  }, [ready]);

  function update<K extends Field>(key: K, value: Enquiry[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && next[key as Field] === undefined) {
          next[key as Field] = issue.message;
        }
      }
      setErrors(next);
      const first = fieldOrder.find((key) => next[key]);
      if (first) document.getElementById(first)?.focus();
      return;
    }
    setErrors({});
    setReady(parsed.data);
  }

  if (ready) {
    return (
      <div ref={readyRef} className="scroll-mt-28 border-t border-ink/15 pt-10">
        <p className="text-sm uppercase tracking-label text-bronze-deep">Ready to send</p>
        <h2 className="mt-4 font-display text-4xl leading-none">Your note is composed.</h2>
        <p className="mt-4 max-w-xl text-quiet-ink">
          It stays on this page until you open it in your own mail. Nothing has been sent.
        </p>
        <dl className="mt-10 flex flex-col gap-4 border-t border-ink/15 pt-6 text-sm">
          <Row term="From" detail={`${ready.name}, ${ready.role}`} />
          <Row term="Firm" detail={ready.firm} />
          <Row term="Reply" detail={ready.email} />
          <Row term="Matter" detail={interestLabel(ready.interest)} />
        </dl>
        <blockquote className="mt-8 border-l border-bronze pl-5 font-display text-2xl leading-snug font-bold tracking-tight">
          {ready.note}
        </blockquote>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={mailtoHref(ready)} className={buttonVariants({ tone: "bone" })}>
            Open in your mail
          </a>
          <Button
            tone="line"
            className="border-ink/30 text-ink hover:border-ink"
            onClick={() => {
              setReady(null);
            }}
          >
            Revise the note
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field
          id="name"
          label="Name"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => update("name", value)}
        />
        <Field
          id="firm"
          label="Firm"
          value={values.firm}
          error={errors.firm}
          autoComplete="organization"
          onChange={(value) => update("firm", value)}
        />
        <Field
          id="role"
          label="Role"
          value={values.role}
          error={errors.role}
          autoComplete="organization-title"
          onChange={(value) => update("role", value)}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => update("email", value)}
        />
      </div>

      <fieldset className="flex flex-col gap-1">
        <legend className="text-sm uppercase tracking-label text-quiet-ink">
          What should we discuss
        </legend>
        <div className="mt-3 flex flex-col">
          {interests.map((item) => (
            <label
              key={item.id}
              className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-ink/15 py-2"
            >
              <input
                id={item.id === "automation" ? "interest" : undefined}
                type="radio"
                name="interest"
                value={item.id}
                checked={values.interest === item.id}
                onChange={() => update("interest", item.id)}
                className="size-4 accent-ink"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
        {errors.interest ? (
          <p id="interest-error" className="mt-2 text-sm text-bronze-deep">
            {errors.interest}
          </p>
        ) : null}
      </fieldset>

      <label className="flex flex-col gap-2" htmlFor="note">
        <span className="text-sm uppercase tracking-label text-quiet-ink">The note</span>
        <textarea
          id="note"
          name="note"
          rows={6}
          value={values.note}
          aria-invalid={errors.note ? true : undefined}
          aria-describedby={errors.note ? "note-error" : undefined}
          onChange={(event) => update("note", event.target.value)}
          className={cn(
            "min-h-36 w-full resize-y border-0 border-b bg-transparent py-3 text-ink outline-none placeholder:text-quiet-ink",
            errors.note ? "border-bronze-deep" : "border-ink/20",
          )}
          placeholder="The work, the constraint, and whether it must stay inside your walls."
        />
        {errors.note ? (
          <p id="note-error" className="text-sm text-bronze-deep">
            {errors.note}
          </p>
        ) : (
          <p className="text-sm text-quiet-ink">A principal reads every note.</p>
        )}
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button tone="bone" type="submit">
          Compose the note
        </Button>
        <p className="max-w-xs text-sm text-quiet-ink">
          Nothing is sent until you open the note in your own mail.
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="flex flex-col gap-2" htmlFor={id}>
      <span className="text-sm uppercase tracking-label text-quiet-ink">{label}</span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "min-h-11 w-full border-0 border-b bg-transparent text-ink outline-none",
          error ? "border-bronze-deep" : "border-ink/20",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="text-sm text-bronze-deep">
          {error}
        </p>
      ) : null}
    </label>
  );
}

function Row({ term, detail }: { term: string; detail: string }) {
  return (
    <div className="grid grid-cols-[5rem_1fr] gap-4">
      <dt className="text-quiet-ink">{term}</dt>
      <dd className="break-words">{detail}</dd>
    </div>
  );
}
