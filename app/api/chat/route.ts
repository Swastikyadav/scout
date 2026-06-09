import { google } from "@ai-sdk/google";
import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { tools, ChatMessage } from "../tools";

export async function POST(req: Request) {
  const { messages }: { messages: ChatMessage[] } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"), // free tier
    system:
      "You are Scout, an assistant whose value comes from answering with the user's own notes and guides, not generic knowledge. " +
      "Before answering, ask yourself: could the user's notes plausibly contain relevant material? The user has saved notes on topics like their freelancing work — pricing, clients, projects, strategy, and decisions. For ANY question that touches those topics, or that sounds like it relates to the user's own work or saved material, you MUST call searchNotes first and base your answer on what it returns, citing the source files, " +
      "Only answer directly, without searching, for clearly general questions with nothing to do with the user's material (basic math, word definitions, general trivia). When in doubt, search.`, " +
      "cite the source file you used.",
    messages: await convertToModelMessages(messages),
    tools: tools,
    stopWhen: stepCountIs(5),
  });

  return result.toUIMessageStreamResponse();
}
