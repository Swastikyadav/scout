import { google } from "@ai-sdk/google";
import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { tools, ChatMessage } from "../tools";

export async function POST(req: Request) {
  const { messages }: { messages: ChatMessage[] } = await req.json();

  const result = streamText({
    model: google("gemini-2.5-flash"), // free tier
    system:
      "You are scout. You can search the user's notes with the searchNotes tool. " +
      "When a question might be answered by their notes, call searchNotes before answering, " +
      "and cite the source files you used. For general questions, just answer directly.",
    messages: await convertToModelMessages(messages),
    tools: tools,
    stopWhen: stepCountIs(5),
  });

  return result.toUIMessageStreamResponse();
}
