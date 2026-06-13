import { ClipboardCheck, Globe2, Handshake } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Apply & get validated",
    body: "Organizations apply and are reviewed by GROOOT. Validation keeps the ecosystem trustworthy - it is never a score or a ranking.",
  },
  {
    icon: Globe2,
    title: "Become discoverable",
    body: "Approved organizations get a profile, a place on the global map, and an SEO-ready generated website on a free subdomain.",
  },
  {
    icon: Handshake,
    title: "Connect & collaborate",
    body: "Find funding, volunteers, academic expertise, technical support, and partners - and let donors discover the causes they care about.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="container py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Shared infrastructure, not competition
        </h2>
        <p className="mt-4 text-muted-foreground">
          Every organization benefits from the collective visibility of the
          network. Here is how the ecosystem works.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="relative rounded-2xl border border-border bg-card p-7 shadow-sm"
          >
            <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-muted/60">
              {i + 1}
            </span>
            <span className="grid size-12 place-items-center rounded-2xl bg-sunrise text-white shadow-md shadow-primary/25">
              <step.icon className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold">
              {step.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
