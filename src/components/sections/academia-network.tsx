import { GraduationCap, HandCoins, Network, Sprout } from "lucide-react";

const branches = [
  {
    icon: GraduationCap,
    title: "Academia",
    body: "Researchers can connect with NGOs to study real challenges, co-design field research, and turn expert knowledge into practical support.",
  },
  {
    icon: Sprout,
    title: "NGOs",
    body: "Organizations can find academic partners for evidence, strategy, evaluation, and specialist knowledge that strengthens their work.",
  },
  {
    icon: HandCoins,
    title: "Donors",
    body: "Donors can discover trusted organizations, understand their needs, and support projects with clearer context and collective visibility.",
  },
];

export function AcademiaNetwork() {
  return (
    <section className="container py-20">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <Network className="size-3.5 text-primary" />
            Academia, NGOs, and donors
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            GROOOT is a tree that connects three things together.
          </h2>
          <p className="mt-4 text-muted-foreground">
            The roots are shared trust and validation. The trunk is one platform.
            The branches connect academic research, NGO practice, and donor
            support so every participant strengthens the others.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {branches.map((branch) => (
            <article
              key={branch.title}
              className="rounded-lg border border-border bg-card/90 p-5 shadow-sm backdrop-blur"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-sunrise text-white shadow-sm">
                <branch.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {branch.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {branch.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
