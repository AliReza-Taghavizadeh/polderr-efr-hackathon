import type { Organization } from "@/types";
import { ecosystem, issueAreaBySlug } from "@/lib/config/ecosystem";

/**
 * Plain-language, machine-readable summary of an organization.
 * Surfaced on profiles for AI discoverability and used in meta descriptions.
 */
export function aiSummary(org: Organization): string {
  const areas = org.issueAreas
    .map((s) => issueAreaBySlug.get(s)?.label ?? s)
    .join(", ");
  const led = org.refugeeLed ? "refugee-led " : "";
  const seeking = org.partnershipInterests
    .map((s) =>
      ecosystem.partnershipInterests
        .find((p) => p.slug === s)
        ?.label.replace("Looking for ", ""),
    )
    .filter(Boolean)
    .join(", ");

  return `${org.name} is a ${led}organization based in ${org.city}, ${org.country}, working on ${areas}. ${org.mission} It is part of the ${ecosystem.name} ecosystem${seeking ? ` and is currently open to: ${seeking}.` : "."}`;
}
