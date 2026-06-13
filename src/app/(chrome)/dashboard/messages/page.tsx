import { getConversationsForCurrentUser } from "@/lib/data/messages";
import { Inbox } from "@/components/dashboard/inbox";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const conversations = await getConversationsForCurrentUser();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Messages
        </h1>
        <p className="mt-2 text-muted-foreground">
          Conversations between NGOs, donors, academics, and GROOOT admins -
          all in one inbox.
        </p>
      </header>

      <Inbox initial={conversations} />
    </div>
  );
}
