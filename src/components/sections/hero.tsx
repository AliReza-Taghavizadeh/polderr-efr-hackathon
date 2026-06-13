"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, TreePine } from "lucide-react";

import { ecosystem } from "@/lib/config/ecosystem";
import { Button } from "@/components/ui/button";
import { AnimatedGlobe } from "@/components/sections/animated-globe";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-aurora">
      <div className="container grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <TreePine className="size-3.5 text-primary" />
            Growing Refugee Organisations Overcome Obstacles Together
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            GROOOT is a tree for{" "}
            <span className="text-gradient">knowledge, NGOs, and donors.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            {ecosystem.name} connects academia, NGOs, and donors so refugee-led
            organizations can find expert knowledge, research partnerships,
            funding, visibility, and collaboration in one rooted network.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="sunrise" size="lg">
              <Link href="/join">
                Join as NGO <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/donors">Become a partner</Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/organizations">Explore organizations</Link>
            </Button>
          </div>
          <Link
            href="/donate"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <Heart className="size-4" /> Or donate as a guest — no sign-up needed
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <AnimatedGlobe />
        </motion.div>
      </div>
    </section>
  );
}
