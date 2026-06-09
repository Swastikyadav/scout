// scripts/ingest.mts   (run with: npx tsx scripts/ingest.mts)
// .mts forces ES-module format so the top-level `await` below is allowed.
import { google } from "@ai-sdk/google";
import { embedMany } from "ai";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Naive chunker: split on blank lines, pack into ~800-char chunks.
function chunk(text: string, size = 800): string[] {
  const paras = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const chunks: string[] = [];
  let buf = "";
  for (const p of paras) {
    if ((buf + "\n\n" + p).length > size && buf) {
      chunks.push(buf);
      buf = p;
    } else {
      buf = buf ? buf + "\n\n" + p : p;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

const files = (await readdir("notes")).filter((f) => /\.(md|txt)$/.test(f));
const records: { source: string; text: string }[] = [];
for (const f of files) {
  const content = await readFile(path.join("notes", f), "utf8");
  for (const c of chunk(content)) records.push({ source: f, text: c });
}

const { embeddings } = await embedMany({
  model: google.embeddingModel("gemini-embedding-001"), // current embedding model
  values: records.map((r) => r.text),
});

const store = records.map((r, i) => ({ ...r, embedding: embeddings[i] }));
await writeFile("store.json", JSON.stringify(store));
console.log(`Embedded ${store.length} chunks from ${files.length} files.`);
