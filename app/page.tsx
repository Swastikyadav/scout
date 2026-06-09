"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import { isToolUIPart, getToolName } from "ai";
import type { ChatMessage } from "./api/tools";

export default function Home() {
  const { messages, sendMessage, status } = useChat<ChatMessage>();
  const [input, setInput] = useState("");

  return (
    <>
      {messages.map((m) => (
        <div key={m.id}>
          <strong>{m.role}</strong>
          {m.parts.map((part, i) => {
            if (part.type === "text") return <span key={i}>{part.text}</span>;
            if (isToolUIPart(part)) {
              const name =
                part.type === "dynamic-tool"
                  ? part.toolName
                  : getToolName(part);
              if (part.state === "output-error") {
                return (
                  <div key={i} style={{ color: "#c0392b" }}>
                    ⚠️ {name} failed: {part.errorText}
                  </div>
                );
              }
              return (
                <div key={i} style={{ opacity: 0.6, fontStyle: "italic" }}>
                  🔧 {name}…
                </div>
              );
            }
            return null;
          })}
        </div>
      ))}
      <div>--------</div>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (input.trim()) {
            sendMessage({ text: input });
            setInput("");
          }
        }}
      >
        <input
          type="text"
          value={input}
          placeholder="enter your prompt"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={status !== "ready"}>
          Send
        </button>
      </form>
    </>
  );
}
