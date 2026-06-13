import { NextResponse } from "next/server";
import { z } from "zod";

import { requireRole } from "@/lib/auth";
import { startConversationWithOrganization } from "@/lib/data/messages";

const schema = z.object({
  organizationSlug: z.string().min(1),
  subject: z.string().min(3),
  body: z.string().min(3),
});

export async function POST(request: Request) {
  await requireRole(["ngo", "donor", "admin"]);

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid payload" },
      { status: 400 },
    );
  }

  try {
    await startConversationWithOrganization(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not start conversation" },
      { status: 500 },
    );
  }
}

