import { isToolUIPart, getToolName } from "ai";
import type { ChatMessage } from "@/app/api/tools";
import { TextPart } from "./TextPart";
import { ToolCall } from "./ToolCall";

type Part = ChatMessage["parts"][number];

// Pull a human-friendly label out of a tool's input (e.g. searchNotes' query).
function detailFrom(input: unknown): string | undefined {
  if (input && typeof input === "object" && "query" in input) {
    const q = (input as { query?: unknown }).query;
    if (typeof q === "string") return q;
  }
  return undefined;
}

// Decides what a single message part is and routes it to the right renderer.
export function MessagePart({
  part,
  markdown,
}: {
  part: Part;
  markdown?: boolean;
}) {
  if (part.type === "text")
    return <TextPart text={part.text} markdown={markdown} />;

  // isToolUIPart covers BOTH static (tool-<name>) and dynamic (MCP) tools.
  if (isToolUIPart(part)) {
    const name =
      part.type === "dynamic-tool" ? part.toolName : getToolName(part);
    const detail = detailFrom((part as { input?: unknown }).input);
    const errorText =
      part.state === "output-error" ? part.errorText : undefined;

    return (
      <ToolCall
        name={name}
        state={part.state}
        detail={detail}
        errorText={errorText}
      />
    );
  }

  return null;
}
