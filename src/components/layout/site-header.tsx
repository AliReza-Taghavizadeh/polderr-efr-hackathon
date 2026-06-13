"use client";

import Link from "next/link";
import { useState } from "react";
import { LayoutDashboard, Menu, TreePine, X } from "lucide-react";

import { ecosystem } from "@/lib/config/ecosystem";
import { signOut } from "@/app/auth/actions";
import { useSession } from "@/components/auth/session";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/organizations", label: "Organizations" },
  { href: "/map", label: "Map" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { session } = useSession();
  const user = session;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-display font-extrabold">
          <span className="grid size-9 place-items-center rounded-xl bg-sunrise text-white shadow-md shadow-primary/30">
            <TreePine className="size-5" />
          </span>
          <span className="text-lg tracking-tight">{ecosystem.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">
                  <LayoutDashboard className="size-4" /> Dashboard
                </Link>
              </Button>
              <form action={signOut}>
                <Button type="submit" variant="outline" size="sm">
                  Sign out
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild variant="sunrise" size="sm">
                <Link href="/signup">Join</Link>
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-border md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border/60 md:hidden",
          open ? "max-h-96" : "max-h-0",
        )}
        style={{ transition: "max-height 0.25s ease" }}
      >
        <div className="container flex flex-col gap-1 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-medium hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">
            {user ? (
              <>
                <Button asChild variant="outline" size="sm" className="flex-1">
                  <Link href="/dashboard" onClick={() => setOpen(false)}>
                    Dashboard
                  </Link>
                </Button>
                <form action={signOut} className="flex-1">
                  <Button type="submit" variant="ghost" size="sm" className="w-full">
                    Sign out
                  </Button>
                </form>
              </>
            ) : (
              <>
                <Button asChild variant="outline" size="sm" className="flex-1">
                  <Link href="/login">Log in</Link>
                </Button>
                <Button asChild variant="sunrise" size="sm" className="flex-1">
                  <Link href="/signup">Join as NGO</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
