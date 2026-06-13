import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { ecosystem } from "@/lib/config/ecosystem";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${ecosystem.name} — ${ecosystem.tagline}`,
    template: `%s · ${ecosystem.shortName}`,
  },
  description: ecosystem.description,
  openGraph: {
    type: "website",
    siteName: ecosystem.name,
    title: ecosystem.name,
    description: ecosystem.description,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: ecosystem.name,
    description: ecosystem.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
