"use client";

import Link from "next/link";

import { useSession } from "@/components/auth/session";
import { Button } from "@/components/ui/button";

export function PostRequestCta() {
  const { session, loading } = useSession();
  if (loading) return null;
  if (!session || (session.role !== "ngo" && session.role !== "admin")) {
    return null;
  }

  return (
    <Button asChild variant="sunrise">
      <Link href="/dashboard/partnerships/new">Post a request</Link>
    </Button>
  );
}

