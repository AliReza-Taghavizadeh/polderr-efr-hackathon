import Link from "next/link";

import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="container pb-24">
      <div className="bg-sunrise relative overflow-hidden rounded-3xl px-8 py-16 text-center text-white shadow-xl">
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Become part of the ecosystem
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/90">
            Whether you run an organization, want to partner, or simply want to
            help — there is a place for you here.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
              <Link href="/join">Join as NGO</Link>
            </Button>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link href="/donate">Donate as a guest</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
