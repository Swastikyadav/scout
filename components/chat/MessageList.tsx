"use client";

import { useEffect, useRef } from "react";
import type { ChatStatus } from "ai";
import type { ChatMessage } from "@/app/api/tools";
import { MessageItem } from "./MessageItem";
import { TypingIndicator } from "./TypingIndicator";

// Scrollable transcript. Auto-scrolls to the newest content and shows a
// typing indicator while waiting for the assistant's first token.
export function MessageList({
  messages,
  status,
}: {
  messages: ChatMessage[];
  status: ChatStatus;
}) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  const waiting = status === "submitted" && messages.at(-1)?.role === "user";

  return (
    <div className="flex-1 space-y-4 overflow-y-auto bg-zinc-50 px-4 py-6 dark:bg-zinc-900/40">
      {messages.length === 0 && (
        <p className="mt-8 text-center text-sm text-zinc-400">
          Ask about your notes or your GitHub repositories to get started.
        </p>
      )}
      {messages.map((m) => (
        <MessageItem key={m.id} message={m} />
      ))}
      {waiting && <TypingIndicator />}
      <div ref={endRef} />
    </div>
  );
}
