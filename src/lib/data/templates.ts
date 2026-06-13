/** Website templates available to organizations in the site builder. */

export type WebsiteTemplate = {
  id: "sunrise" | "meadow" | "aurora";
  name: string;
  description: string;
  /** Tailwind gradient utility used for the hero. */
  heroClass: string;
  accent: string; // hsl
};

export const templates: WebsiteTemplate[] = [
  {
    id: "sunrise",
    name: "Sunrise",
    description: "Warm orange energy — bold and optimistic.",
    heroClass: "bg-sunrise",
    accent: "24 94% 53%",
  },
  {
    id: "meadow",
    name: "Meadow",
    description: "Grounded greens with a calm, growth-forward feel.",
    heroClass: "bg-meadow",
    accent: "152 55% 36%",
  },
  {
    id: "aurora",
    name: "Aurora",
    description: "Soft multi-tone blend — gentle and welcoming.",
    heroClass: "bg-aurora",
    accent: "205 82% 52%",
  },
];

export const templateById = new Map(templates.map((t) => [t.id, t]));
