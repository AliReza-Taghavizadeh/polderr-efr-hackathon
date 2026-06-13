import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export type ChatMessage = {
  id: string;
  fromMe: boolean;
  body: string;
  at: string;
};

export type Conversation = {
  id: string;
  withName: string;
  withEmoji: string;
  role: "NGO" | "Donor" | "Admin";
  preview: string;
  unread: number;
  subject?: string;
  messages: ChatMessage[];
};

const seedConversations: Conversation[] = [
  {
    id: "c1",
    withName: "TerraFund",
    withEmoji: "🌍",
    role: "Donor",
    preview: "We'd love to learn more about your solar academy…",
    unread: 2,
    messages: [
      { id: "m1", fromMe: false, body: "Hi! We saw your profile on GROOOT and love the mission.", at: "09:12" },
      { id: "m2", fromMe: false, body: "We'd love to learn more about your solar academy and how we could fund a cohort.", at: "09:13" },
      { id: "m3", fromMe: true, body: "Thank you so much! A full cohort is €18k and trains 60 women. Happy to share a breakdown.", at: "09:40" },
    ],
  },
  {
    id: "c2",
    withName: "She Leads Delft",
    withEmoji: "💡",
    role: "NGO",
    preview: "Could we co-host a mentorship session?",
    unread: 0,
    messages: [
      { id: "m1", fromMe: false, body: "Hello neighbours! Could we co-host a mentorship session next month?", at: "Mon" },
      { id: "m2", fromMe: true, body: "Absolutely — let's combine our networks. I'll send some dates.", at: "Mon" },
    ],
  },
  {
    id: "c3",
    withName: "GROOOT Admin",
    withEmoji: "⚡",
    role: "Admin",
    preview: "Your application has moved to Under review.",
    unread: 1,
    messages: [
      { id: "m1", fromMe: false, body: "Your application has moved to Under review. We'll be in touch shortly!", at: "Tue" },
    ],
  },
];

type RoleLabel = Conversation["role"];

function roleLabel(role: string | null | undefined): RoleLabel {
  if (role === "admin") return "Admin";
  if (role === "ngo") return "NGO";
  return "Donor";
}

function timeLabel(value: string): string {
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return "now";
  return dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

export async function getConversationsForCurrentUser(): Promise<Conversation[]> {
  if (!isSupabaseConfigured) return seedConversations;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return seedConversations;

  const { data: memberships } = await supabase
    .from("conversation_participants")
    .select("conversation_id")
    .eq("profile_id", user.id);

  const conversationIds = (memberships ?? []).map((m) => m.conversation_id as string);
  if (conversationIds.length === 0) return seedConversations;

  const { data: conversationRows } = await supabase
    .from("conversations")
    .select("id,subject,organization_id,created_at")
    .in("id", conversationIds)
    .order("created_at", { ascending: false });

  const { data: participantRows } = await supabase
    .from("conversation_participants")
    .select("conversation_id,profile_id")
    .in("conversation_id", conversationIds);

  const participantIds = Array.from(
    new Set((participantRows ?? []).map((p) => p.profile_id as string)),
  );
  const { data: profileRows } = participantIds.length
    ? await supabase
        .from("profiles")
        .select("id,full_name,role")
        .in("id", participantIds)
    : { data: [] as { id: string; full_name: string | null; role: string | null }[] };

  const { data: messageRows } = await supabase
    .from("messages")
    .select("id,conversation_id,sender_id,body,created_at")
    .in("conversation_id", conversationIds)
    .order("created_at", { ascending: true });

  const orgIds = Array.from(
    new Set(
      (conversationRows ?? [])
        .map((c) => c.organization_id as string | null)
        .filter((id): id is string => Boolean(id)),
    ),
  );
  const { data: orgRows } = orgIds.length
    ? await createPublicClient()!
        .from("organizations")
        .select("id,name,logo_emoji")
        .in("id", orgIds)
    : { data: [] as { id: string; name: string; logo_emoji: string | null }[] };

  const profilesById = new Map(
    (profileRows ?? []).map((p) => [p.id as string, p]),
  );
  const orgById = new Map((orgRows ?? []).map((o) => [o.id as string, o]));
  const participantsByConversation = new Map<string, string[]>();
  for (const row of participantRows ?? []) {
    const key = row.conversation_id as string;
    participantsByConversation.set(key, [
      ...(participantsByConversation.get(key) ?? []),
      row.profile_id as string,
    ]);
  }

  const messagesByConversation = new Map<string, ChatMessage[]>();
  for (const row of messageRows ?? []) {
    const key = row.conversation_id as string;
    messagesByConversation.set(key, [
      ...(messagesByConversation.get(key) ?? []),
      {
        id: row.id as string,
        fromMe: (row.sender_id as string) === user.id,
        body: row.body as string,
        at: timeLabel(row.created_at as string),
      },
    ]);
  }

  return (conversationRows ?? []).map((c) => {
    const participantIdsForConversation = participantsByConversation.get(c.id as string) ?? [];
    const otherId = participantIdsForConversation.find((id) => id !== user.id);
    const otherProfile = otherId ? profilesById.get(otherId) : undefined;
    const org = c.organization_id ? orgById.get(c.organization_id as string) : undefined;
    const withName =
      otherProfile?.full_name ?? org?.name ?? c.subject ?? "Conversation";
    const withEmoji = org?.logo_emoji ?? (otherProfile?.role === "admin" ? "⚡" : "💬");
    const role = roleLabel(otherProfile?.role);
    const messages = messagesByConversation.get(c.id as string) ?? [];
    const preview = messages[messages.length - 1]?.body ?? "No messages yet";

    return {
      id: c.id as string,
      withName,
      withEmoji,
      role,
      preview,
      unread: 0,
      subject: (c.subject as string | null) ?? undefined,
      messages,
    };
  });
}

export async function sendMessageToConversation(
  conversationId: string,
  body: string,
): Promise<void> {
  if (!isSupabaseConfigured) return;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please log in to send messages.");

  const { error } = await supabase.from("messages").insert({
    conversation_id: conversationId,
    sender_id: user.id,
    body,
  });
  if (error) throw new Error(error.message);
}

export async function startConversationWithOrganization(input: {
  organizationSlug: string;
  subject: string;
  body: string;
}): Promise<void> {
  if (!isSupabaseConfigured) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Please log in to contact organizations.");

  const publicClient = createPublicClient();
  if (!publicClient) return;

  const { data: org } = await publicClient
    .from("organizations")
    .select("id,name,owner_id")
    .eq("slug", input.organizationSlug)
    .maybeSingle();

  if (!org?.id) {
    throw new Error("Organization not found.");
  }

  const admin = createAdminClient();
  const { data: convo, error: convoErr } = await admin
    .from("conversations")
    .insert({
      organization_id: org.id,
      subject: input.subject,
      started_by: user.id,
    })
    .select("id")
    .single();

  if (convoErr || !convo) throw new Error(convoErr?.message ?? "Could not start chat.");

  const participants = [user.id, org.owner_id].filter(
    (id, idx, list): id is string => Boolean(id) && list.indexOf(id) === idx,
  );
  if (participants.length > 0) {
    await admin.from("conversation_participants").insert(
      participants.map((profileId) => ({
        conversation_id: convo.id,
        profile_id: profileId,
      })),
    );
  }

  await admin.from("messages").insert({
    conversation_id: convo.id,
    sender_id: user.id,
    body: input.body,
  });
}
