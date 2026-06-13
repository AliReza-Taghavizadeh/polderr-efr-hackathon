import { NextResponse } from "next/server";

import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSessionUser();
  return NextResponse.json(
    session ? { name: session.name, role: session.role } : null,
  );
}
