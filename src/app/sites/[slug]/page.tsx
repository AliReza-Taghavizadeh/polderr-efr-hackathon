import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAllOrganizationSlugs, getOrganizationBySlug } from "@/lib/data/organizations";
import { ecosystem, issueAreaBySlug } from "@/lib/config/ecosystem";
import { templateById } from "@/lib/data/templates";

// Standalone generated microsite — intentionally does NOT use the platform
// header/footer. Subdomain requests (ngo.grooot.org) are rewritten
// here by src/proxy.ts.

type SearchParams = Promise<{ template?: string; color?: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllOrganizationSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) return {};
  return {
    title: `${org.name}`,
    description: org.mission,
    alternates: { canonical: `/sites/${org.slug}` },
  };
}

export default async function GeneratedSite({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const { template = "sunrise", color } = await searchParams;
  const org = await getOrganizationBySlug(slug);
  if (!org) notFound();

  const tpl = templateById.get(template as never) ?? templateById.get("sunrise")!;
  const accent = color ?? tpl.accent;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: org.name,
    description: org.mission,
    url: `https://${org.slug}.${ecosystem.rootDomain}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: org.city,
      addressCountry: org.country,
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <header className={`${tpl.heroClass} px-6 py-20 text-white`}>
        <div className="mx-auto max-w-4xl">
          <span className="text-5xl">{org.logoEmoji}</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {org.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-white/90">{org.mission}</p>
          <p className="mt-4 text-sm text-white/80">
            {org.city}, {org.country}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-12 px-6 py-14">
        <section>
          <h2
            className="font-display text-2xl font-bold"
            style={{ color: `hsl(${accent})` }}
          >
            Our story
          </h2>
          <p className="mt-3 text-muted-foreground">{org.story}</p>
        </section>

        <section>
          <h2
            className="font-display text-2xl font-bold"
            style={{ color: `hsl(${accent})` }}
          >
            What we focus on
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {org.issueAreas.map((s) => (
              <span
                key={s}
                className="rounded-full px-3 py-1 text-sm font-medium text-white"
                style={{ background: `hsl(${accent})` }}
              >
                {issueAreaBySlug.get(s)?.label ?? s}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2
            className="font-display text-2xl font-bold"
            style={{ color: `hsl(${accent})` }}
          >
            Projects
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {org.projects.map((p) => (
              <div key={p.id} className="rounded-2xl border border-border p-5">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-border p-6">
          <h2 className="font-display text-xl font-bold">Get in touch</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Reach out at{" "}
            <a
              className="font-medium underline"
              style={{ color: `hsl(${accent})` }}
              href={`mailto:${ecosystem.contactEmail}`}
            >
              {ecosystem.contactEmail}
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
        Part of the {ecosystem.name} ecosystem · powered by collective visibility
      </footer>
    </div>
  );
}
