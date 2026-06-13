import { getEcosystemStats } from "@/lib/data/organizations";

export async function Stats() {
  const stats = await getEcosystemStats();
  const items = [
    { label: "Organizations onboarded", value: stats.organizations },
    { label: "Countries represented", value: stats.countries },
    { label: "Active projects", value: stats.activeProjects },
    { label: "Refugee-led", value: stats.refugeeLed },
  ];

  return (
    <section className="border-y border-border/60 bg-background">
      <div className="container grid grid-cols-2 gap-6 py-12 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <div className="font-display text-4xl font-extrabold text-gradient">
              {item.value}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
