import { tool } from "ai";
import { z } from "zod";

import { InferUITools, UIMessage, UIDataTypes } from "ai";

import { retrieveNotes } from "@/lib/retrieve";

export const searchNotes = tool({
  description:
    "Searches the user's personal notes and guides, including their freelancing guide and saved references, plans, and decisions. " +
    "Call this for any question about topics the user may have written about — pricing, clients, workflow, strategy, past decisions — " +
    "so answers are grounded in the user's own material instead of generic advice.",
  inputSchema: z.object({
    query: z.string().describe("What to look up in the notes"),
  }),
  execute: async ({ query }) => {
    const hits = await retrieveNotes(query);

    return {
      results: hits.map((h) => ({ source: h.source, text: h.text })),
    };
  },
});

export const tools = { searchNotes };
export type ChatMessage = UIMessage<
  unknown,
  UIDataTypes,
  InferUITools<typeof tools>
>;
