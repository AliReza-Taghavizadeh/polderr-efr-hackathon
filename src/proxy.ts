import { NextResponse, type NextRequest } from "next/server";

import { ecosystem } from "@/lib/config/ecosystem";
import { updateSession } from "@/lib/supabase/middleware";

const RESERVED = new Set(["www", "app", "api", "admin"]);

/**
 * Maps `ngo.grooot.org` to the generated microsite at /sites/ngo.
 * Returns null when the host is not an organization subdomain (e.g. localhost
 * or the apex domain), so normal routing proceeds.
 */
function subdomainRewrite(request: NextRequest): NextResponse | null {
  const host = request.headers.get("host")?.split(":")[0] ?? "";
  if (!host.endsWith(ecosystem.rootDomain) || host === ecosystem.rootDomain) {
    return null;
  }
  const sub = host.slice(0, -(ecosystem.rootDomain.length + 1));
  if (!sub || sub.includes(".") || RESERVED.has(sub)) return null;

  const url = request.nextUrl.clone();
  if (url.pathname.startsWith("/sites/")) return null;
  url.pathname = `/sites/${sub}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

// Next.js 16 "proxy" convention (replaces the deprecated "middleware" file).
export async function proxy(request: NextRequest) {
  const rewrite = subdomainRewrite(request);
  if (rewrite) return rewrite;
  return updateSession(request);
}

export const config = {
  matcher: [
    // All paths except static assets and image optimization files.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
