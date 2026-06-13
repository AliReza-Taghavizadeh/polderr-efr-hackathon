import { NextResponse } from "next/server";
import { z } from "zod";

import { submitNgoApplication } from "@/lib/data/applications";

const schema = z.object({
  name: z.string().min(2),
  country: z.string().min(2),
  city: z.string().optional(),
  mission: z.string().min(20),
  story: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  issueAreas: z.array(z.string()).min(1),
  documentName: z.string().optional(),
  documentUrl: z.string().optional(),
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
    await submitNgoApplication(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Submission failed" },
      { status: 500 },
    );
  }
}

