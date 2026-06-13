"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import type { ChatMessage, Conversation } from "@/lib/data/messages";
import { defaultLocale, dir, localeNames, locales, translateChatMessage, type Locale } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function Inbox({ initial }: { initial: Conversation[] }) {
  const [convos, setConvos] = useState(initial);
  const [activeId, setActiveId] = useState(initial[0]?.id);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [lang, setLang] = useState<Locale>(defaultLocale);

  const active = convos.find((c) => c.id === activeId);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !active || sending) return;
    setSending(true);
    const msg: ChatMessage = {
      id: `local-${Date.now()}`,
      fromMe: true,
      body: draft.trim(),
      at: "now",
    };
    setConvos((list) =>
      list.map((c) =>
        c.id === active.id
          ? { ...c, messages: [...c.messages, msg], preview: msg.body }
          : c,
      ),
    );
    const payload = msg.body;
    setDraft("");

    try {
      const response = await fetch(`/api/messages/${active.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: payload }),
      });

      if (!response.ok) {
        setConvos((list) =>
          list.map((c) =>
            c.id === active.id
              ? {
                  ...c,
                  messages: c.messages.filter((m) => m.id !== msg.id),
                }
              : c,
          ),
        );
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid h-[560px] overflow-hidden rounded-2xl border border-border md:grid-cols-[280px_1fr]">
      {/* Conversation list */}
      <ul className="overflow-y-auto border-b border-border md:border-b-0 md:border-r">
        {convos.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => {
                setActiveId(c.id);
                setConvos((list) =>
                  list.map((x) => (x.id === c.id ? { ...x, unread: 0 } : x)),
                );
              }}
              className={cn(
                "flex w-full items-start gap-3 border-b border-border/60 p-4 text-left transition-colors hover:bg-muted",
                activeId === c.id && "bg-muted",
              )}
            >
              <span aria-hidden className="text-2xl">
                {c.withEmoji}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate font-medium">{c.withName}</span>
                  {c.unread > 0 && (
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                      {c.unread}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                  {c.preview}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Thread */}
      {active ? (
        <div className="flex flex-col">
          <div className="flex items-center gap-2 border-b border-border p-4">
            <span aria-hidden className="text-xl">
              {active.withEmoji}
            </span>
            <span className="font-medium">{active.withName}</span>
            <Badge tone="neutral">{active.role}</Badge>
            <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
              Translate
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Locale)}
                className="h-8 rounded-lg border border-input bg-background px-2 text-xs"
              >
                {locales.map((locale) => (
                  <option key={locale} value={locale}>
                    {localeNames[locale]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4" dir={dir(lang)}>
            {active.messages.map((m) => (
              <div
                key={m.id}
                className={cn("flex", m.fromMe ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
                    m.fromMe
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                  )}
                >
                  {translateChatMessage(m.body, lang)}
                  <span
                    className={cn(
                      "mt-1 block text-[10px]",
                      m.fromMe ? "text-primary-foreground/70" : "text-muted-foreground",
                    )}
                  >
                    {m.at}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-border p-3">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message…"
              aria-label="Message"
              disabled={sending}
            />
            <Button type="submit" size="icon" aria-label="Send" disabled={sending}>
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      ) : (
        <div className="grid place-items-center text-muted-foreground">
          Select a conversation
        </div>
      )}
    </div>
  );
}
