import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Sparkles } from "lucide-react";

import {
  getAllOrganizationSlugs,
  getOrganizationBySlug,
} from "@/lib/data/organizations";
import { aiSummary } from "@/lib/seo/summary";
import {
  ecosystem,
  issueAreaBySlug,
} from "@/lib/config/ecosystem";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OrgContactPanel } from "@/components/organizations/org-contact-panel";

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
    title: org.name,
    description: org.mission,
    openGraph: {
      title: `${org.name} · ${ecosystem.shortName}`,
      description: org.mission,
      type: "profile",
    },
    alternates: { canonical: `/organizations/${org.slug}` },
  };
}

export default async function OrganizationProfile({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const org = await getOrganizationBySlug(slug);
  if (!org) notFound();

  // schema.org structured data for SEO + AI discoverability.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: org.name,
    description: org.mission,
    address: {
      "@type": "PostalAddress",
      addressLocality: org.city,
      addressCountry: org.country,
    },
    areaServed: org.country,
    knowsAbout: org.issueAreas.map(
      (s) => issueAreaBySlug.get(s)?.label ?? s,
    ),
    memberOf: { "@type": "Organization", name: ecosystem.name },
  };

  return (
    <article className="container max-w-4xl py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
        <Link href="/organizations">
          <ArrowLeft className="size-4" /> All organizations
        </Link>
      </Button>

      <div className="relative mb-6 h-56 w-full overflow-hidden rounded-3xl sm:h-72">
        <Image
          src={org.imageUrl}
          alt=""
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <span
          aria-hidden
          className="absolute left-5 top-5 grid size-14 place-items-center rounded-2xl bg-white/90 text-3xl shadow-md backdrop-blur"
        >
          {org.logoEmoji}
        </span>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {org.name}
          </h1>
          {org.refugeeLed && (
            <Badge tone="orange">
              <Sparkles className="size-3" /> Refugee-led
            </Badge>
          )}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="size-4" />
          {org.city}, {org.country}
        </p>
        <p className="mt-4 max-w-2xl text-lg">{org.mission}</p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2">
        {org.issueAreas.map((s) => {
          const area = issueAreaBySlug.get(s);
          return area ? (
            <Badge key={s} tone={area.tone}>
              {area.label}
            </Badge>
          ) : null;
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-2">
          <Card className="border-secondary/30 bg-secondary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="size-4 text-secondary" /> At a glance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground" data-ai-summary>
                {aiSummary(org)}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Our story</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{org.story}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active projects</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {org.projects.map((p) => (
                <div key={p.id} className="rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium">{p.title}</h3>
                    <Badge tone="green">{p.status}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.summary}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Open to partnership</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {org.partnershipInterests.map((slug) => {
                const interest = ecosystem.partnershipInterests.find(
                  (p) => p.slug === slug,
                );
                return interest ? (
                  <Badge key={slug} tone="outline">
                    {interest.label}
                  </Badge>
                ) : null;
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Needs</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {org.needs.map((slug) => {
                const need = ecosystem.needs.find((n) => n.slug === slug);
                return need ? (
                  <Badge key={slug} tone="amber">
                    {need.label}
                  </Badge>
                ) : null;
              })}
            </CardContent>
          </Card>

          <Button asChild variant="sunrise" className="w-full">
            <Link href={`/donate?org=${org.slug}`}>Support this organization</Link>
          </Button>
          <OrgContactPanel organizationSlug={org.slug} />
          {(org.contactEmail || org.contactPhone) && (
            <p className="text-xs text-muted-foreground">
              {org.contactEmail && <span>{org.contactEmail}</span>}
              {org.contactEmail && org.contactPhone && <span> · </span>}
              {org.contactPhone && <span>{org.contactPhone}</span>}
            </p>
          )}
        </aside>
      </div>
    </article>
  );
}
