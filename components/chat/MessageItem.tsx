import type { ChatMessage } from "@/app/api/tools";
import { MessagePart } from "./MessagePart";

// One message: a bubble aligned by role, rendering each of its parts in order.
export function MessageItem({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[80%] flex-col gap-2 rounded-2xl px-4 py-2.5 text-sm ${
          isUser
            ? "rounded-br-sm bg-emerald-600 text-white"
            : "rounded-bl-sm border border-zinc-200 bg-white text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
        }`}
      >
        {message.parts.map((part, i) => (
          <MessagePart key={i} part={part} markdown={!isUser} />
        ))}
      </div>
    </div>
  );
}
