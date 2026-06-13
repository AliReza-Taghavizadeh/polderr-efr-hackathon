import Link from "next/link";
import { TreePine } from "lucide-react";

import { ecosystem } from "@/lib/config/ecosystem";

const groups = [
  {
    title: "Explore",
    links: [
      { href: "/organizations", label: "Organizations" },
      { href: "/map", label: "Global map" },
      { href: "/partnerships", label: "Partnership hub" },
    ],
  },
  {
    title: "Participate",
    links: [
      { href: "/join", label: "Join as NGO" },
      { href: "/donors", label: "Become a partner" },
      { href: "/donate", label: "Donate as a guest" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "Our mission" },
      { href: "/about#how", label: "How it works" },
      { href: `mailto:${ecosystem.contactEmail}`, label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/40">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-center gap-2 font-display font-extrabold">
            <span className="grid size-9 place-items-center rounded-xl bg-sunrise text-white">
              <TreePine className="size-5" />
            </span>
            <span className="text-lg">{ecosystem.name}</span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground">
            {ecosystem.description}
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Active in {ecosystem.cities.join(", ")}.
          </p>
        </div>

        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-display text-sm font-semibold">{group.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border/60">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {ecosystem.name}. Built as shared
            infrastructure, not a ranking platform.
          </p>
          <p>Made with care for collective visibility.</p>
        </div>
      </div>
    </footer>
  );
}
