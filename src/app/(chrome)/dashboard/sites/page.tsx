import { getApprovedOrganizations } from "@/lib/data/organizations";
import { SiteBuilder } from "@/components/dashboard/site-builder";

export const metadata = { title: "Website builder" };

export default async function SitesPage() {
  // Demo: use the first approved org as "your organization".
  const org = (await getApprovedOrganizations())[0];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Website builder
        </h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Generate an SEO-ready website on a free subdomain — built
          automatically from your profile. Pick a template and accent, then
          preview. Building for <strong>{org.name}</strong>.
        </p>
      </header>

      <SiteBuilder org={org} />
    </div>
  );
}
