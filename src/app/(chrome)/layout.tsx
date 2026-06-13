import { SessionProvider } from "@/components/auth/session";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

/**
 * Chrome layout — wraps the main platform with the site header and footer.
 * Auth state is loaded client-side via SessionProvider so these pages can be
 * statically generated. Generated microsites under /sites live outside this
 * group so they render standalone.
 */
export default function ChromeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </SessionProvider>
  );
}
