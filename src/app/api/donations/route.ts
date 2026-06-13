import { NextResponse } from "next/server";
import { z } from "zod";

import { createDonation } from "@/lib/data/donations";

const schema = z.object({
  amount: z.number().positive(),
  email: z.string().email(),
  organizationSlug: z.string().optional(),
  toEfr: z.boolean(),
  message: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid payload" },
      { status: 400 },
    );
  }

  try {
    await createDonation(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Donation failed" },
      { status: 500 },
    );
  }
}

