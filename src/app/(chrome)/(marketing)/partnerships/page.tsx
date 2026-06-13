import type { Metadata } from "next";

import { getPartnershipPosts } from "@/lib/data/partnerships";
import { PartnershipHub } from "@/components/partnerships/partnership-hub";
import { PostRequestCta } from "@/components/partnerships/post-request-cta";

export const metadata: Metadata = {
  title: "Partnership hub",
  description:
    "Open partnership requests across the ecosystem — funding, volunteers, technical support, and collaboration.",
};

export default async function PartnershipsPage() {
  const posts = await getPartnershipPosts();

  return (
    <div className="container py-14">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight">
            Partnership hub
          </h1>
          <p className="mt-3 text-muted-foreground">
            Facilitated introductions and open requests. Find funding,
            volunteers, technical expertise, and local implementation partners.
          </p>
        </div>
        <PostRequestCta />
      </header>

      <div className="mt-10">
        <PartnershipHub posts={posts} />
      </div>
    </div>
  );
}
