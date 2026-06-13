import { getApprovedOrganizations } from "@/lib/data/organizations";
import { ecosystem } from "@/lib/config/ecosystem";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function escapeXml(s: string) {
  return s.replace(/[<>&'"]/g, (c) =>
    ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!,
  );
}

export async function GET() {
  const orgs = await getApprovedOrganizations();
  const items = orgs
    .map(
      (o) => `    <item>
      <title>${escapeXml(o.name)}</title>
      <link>${baseUrl}/organizations/${o.slug}</link>
      <guid>${baseUrl}/organizations/${o.slug}</guid>
      <description>${escapeXml(o.mission)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(ecosystem.name)} — Organizations</title>
    <link>${baseUrl}</link>
    <description>${escapeXml(ecosystem.description)}</description>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
