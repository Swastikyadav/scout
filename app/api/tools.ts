import { tool } from "ai";
import { z } from "zod";

import { InferUITools, UIMessage, UIDataTypes } from "ai";

export const searchNotes = tool({
  description:
    "Search the users personal notes and documents. Use this whevever the question might be answered by something the user has written or saved.",
  inputSchema: z.object({
    query: z.string().describe("What to look up in the notes"),
  }),
  execute: async ({ query }) => {
    return {
      results: [
        {
          source: "meeting-notes.md",
          text: `We decided to use Postgres for the main DB. (q: ${query})`,
        },
        {
          source: "ideas.md",
          text: "Scout: an agent that routes between notes and GitHub.",
        },
      ],
    };
  },
});

export const tools = { searchNotes };
export type ChatMessage = UIMessage<
  unknown,
  UIDataTypes,
  InferUITools<typeof tools>
>;
