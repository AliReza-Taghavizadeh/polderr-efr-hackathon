import type { MetadataRoute } from "next";

import { getApprovedOrganizations } from "@/lib/data/organizations";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/organizations",
    "/map",
    "/partnerships",
    "/about",
    "/join",
    "/donors",
    "/donate",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const orgRoutes = (await getApprovedOrganizations()).map((org) => ({
    url: `${baseUrl}/organizations/${org.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...orgRoutes];
}
