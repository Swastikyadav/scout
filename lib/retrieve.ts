// lib/retrieve.ts
import { google } from "@ai-sdk/google";
import { embed } from "ai";
import { readFile } from "node:fs/promises";

type Rec = { source: string; text: string; embedding: number[] };
let store: Rec[];

function cosine(a: number[], b: number[]) {
  let dot = 0,
    na = 0,
    nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

export async function retrieveNotes(query: string, k = 4) {
  if (!store) store = JSON.parse(await readFile("store.json", "utf8"));
  const { embedding } = await embed({
    model: google.embeddingModel("gemini-embedding-001"), // MUST match ingest
    value: query,
  });
  return store
    .map((r) => ({
      source: r.source,
      text: r.text,
      score: cosine(embedding, r.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
