import { NextResponse } from "next/server";
import { z } from "zod";

import { requireRole } from "@/lib/auth";
import { sendMessageToConversation } from "@/lib/data/messages";

const schema = z.object({
  body: z.string().min(1),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ conversationId: string }> },
) {
  await requireRole(["ngo", "donor", "admin"]);
  const { conversationId } = await params;

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Message body is required" }, { status: 400 });
  }

  try {
    await sendMessageToConversation(conversationId, parsed.data.body);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not send message" },
      { status: 500 },
    );
  }
}

