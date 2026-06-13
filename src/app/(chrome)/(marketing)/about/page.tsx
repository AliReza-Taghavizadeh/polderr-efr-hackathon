import type { Metadata } from "next";

import { ecosystem } from "@/lib/config/ecosystem";

export const metadata: Metadata = {
  title: "About",
  description: ecosystem.description,
};

export default function AboutPage() {
  return (
    <div className="container max-w-3xl py-16">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">
        About {ecosystem.name}
      </h1>
      <p className="mt-6 text-lg text-muted-foreground">
        {ecosystem.name} is a tree-like platform active in{" "}
        {ecosystem.cities.join(", ")}. We connect academia, NGOs, and donors to
        solve a visibility and knowledge-access problem faced by smaller NGOs
        and refugee-led organizations - groups that often receive less attention
        because they lack technical resources, donor networks, research capacity,
        and search visibility.
      </p>

      <h2 className="mt-12 font-display text-2xl font-bold">What we are not</h2>
      <p className="mt-3 text-muted-foreground">
        We do not rank organizations by performance. We are not a competitive
        marketplace. Visibility on this platform is shared, rotating, and
        fairness-based - by design.
      </p>

      <h2 className="mt-12 font-display text-2xl font-bold">
        What we are building
      </h2>
      <p className="mt-3 text-muted-foreground">
        Shared digital infrastructure where organizations become more
        discoverable together: profiles, an interactive global map, generated
        websites on free subdomains, a partnership hub, academic expertise, and
        collective SEO authority - so the whole network lifts each participant.
      </p>
    </div>
  );
}
