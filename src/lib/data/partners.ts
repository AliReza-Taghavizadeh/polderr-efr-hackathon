/**
 * Supporting partners & donor companies shown on the landing page.
 *
 * These are illustrative ecosystem partners (not real-company endorsements).
 * Each renders as a styled wordmark "logo" so the wall is self-contained.
 */

export type Partner = {
  name: string;
  /** lucide icon name rendered beside the wordmark. */
  icon:
    | "sun"
    | "leaf"
    | "zap"
    | "globe"
    | "sparkles"
    | "trees"
    | "wind"
    | "droplets";
  kind: "Founding partner" | "Energy partner" | "Donor" | "Tech partner";
};

export const partners: Partner[] = [
  { name: "Helios Energy", icon: "sun", kind: "Energy partner" },
  { name: "GreenGrid", icon: "leaf", kind: "Founding partner" },
  { name: "Voltway", icon: "zap", kind: "Energy partner" },
  { name: "TerraFund", icon: "globe", kind: "Donor" },
  { name: "BrightPath", icon: "sparkles", kind: "Donor" },
  { name: "Cedar & Co.", icon: "trees", kind: "Founding partner" },
  { name: "NorthWind", icon: "wind", kind: "Energy partner" },
  { name: "AquaReach", icon: "droplets", kind: "Tech partner" },
];
