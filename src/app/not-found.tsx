import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-display text-7xl font-extrabold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page may have moved, or the organization you&apos;re looking for
        isn&apos;t in the ecosystem yet.
      </p>
      <div className="mt-8 flex gap-3">
        <Button asChild variant="sunrise">
          <Link href="/organizations">Explore organizations</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}
