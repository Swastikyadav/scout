"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import type { ChatMessage } from "./api/tools";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { MessageList } from "@/components/chat/MessageList";
import { ChatInput } from "@/components/chat/ChatInput";

// Container: owns chat state and wires the pieces together. All rendering is
// delegated to single-responsibility components under components/chat/.
export default function Home() {
  const { messages, sendMessage, status } = useChat<ChatMessage>();
  const [input, setInput] = useState("");

  const submit = () => {
    const text = input.trim();
    if (!text) return;
    sendMessage({ text });
    setInput("");
  };

  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-100 p-4 dark:bg-zinc-950">
      <div className="flex h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
        <ChatHeader />
        <MessageList messages={messages} status={status} />
        <ChatInput
          value={input}
          onChange={setInput}
          onSubmit={submit}
          status={status}
        />
      </div>
    </main>
  );
}
