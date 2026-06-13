import { NextResponse } from "next/server";
import { z } from "zod";

import { requireRole } from "@/lib/auth";
import { createPartnershipPost } from "@/lib/data/partnerships";

const schema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
  interest: z.enum(["funding", "volunteers", "technical", "collaboration"]),
});

export async function POST(request: Request) {
  await requireRole(["ngo", "admin"]);

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid payload" },
      { status: 400 },
    );
  }

  try {
    await createPartnershipPost(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not create request" },
      { status: 500 },
    );
  }
}

