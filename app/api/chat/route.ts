import { google } from "@ai-sdk/google";
import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { tools, ChatMessage } from "../tools";

import { createMCPClient } from "@ai-sdk/mcp";

const ALLOW = ["search_repositories", "search_code", "get_file_contents"];

export async function POST(req: Request) {
  const { messages }: { messages: ChatMessage[] } = await req.json();

  // Open a fresh MCP client per request so its lifetime matches the request:
  // opened here, used for the whole agent loop, closed in onFinish below.
  const githubMCPClient = await createMCPClient({
    transport: {
      type: "http",
      url: "https://api.githubcopilot.com/mcp/",
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_PERSONAL_ACCESS_TOKEN}`,
      },
    },
  });
  const githubTools = await githubMCPClient.tools();
  const filteredGithubTools = Object.fromEntries(
    Object.entries(githubTools).filter(([name]) => ALLOW.includes(name)),
  );

  const result = streamText({
    model: google("gemini-2.5-flash"), // free tier
    system:
      "You are Scout, an assistant whose value comes from answering with the user's own notes and guides, not generic knowledge. " +
      "Before answering, ask yourself: could the user's notes plausibly contain relevant material? The user has saved notes on topics like their freelancing work — pricing, clients, projects, strategy, and decisions. For ANY question that touches those topics, or that sounds like it relates to the user's own work or saved material, you MUST call searchNotes first and base your answer on what it returns, citing the source files, " +
      "Only answer directly, without searching, for clearly general questions with nothing to do with the user's material (basic math, word definitions, general trivia). When in doubt, search.`, " +
      "cite the source file you used. " +
      "You also have GitHub tools for the user's live repositories. Use them for questions about repos, issues, pull requests, commits, or code. Use searchNotes for the user's saved notes and writing, use GitHub tools for anything about their code or repository activity. Some questions may need both. " +
      "The user's GitHub username is `swastikyadav`, and the GitHub tools act on behalf of this authenticated account. When the user says 'my repos' or 'my repositories', use this username directly.",
    messages: await convertToModelMessages(messages),
    tools: { ...tools, ...filteredGithubTools },
    stopWhen: stepCountIs(5),
    onFinish: async () => {
      await githubMCPClient.close();
    },
    onError: async () => {
      await githubMCPClient.close();
    },
  });

  return result.toUIMessageStreamResponse();
}
