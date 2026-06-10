import { Streamdown } from "streamdown";

// Renders a text part. Assistant text is markdown (streamdown handles partial
// markdown gracefully while tokens stream in); user text stays plain so the
// bubble's own text color is preserved.
export function TextPart({
  text,
  markdown,
}: {
  text: string;
  markdown?: boolean;
}) {
  if (!markdown) {
    return (
      <p className="whitespace-pre-wrap text-pretty leading-relaxed">{text}</p>
    );
  }

  return (
    <Streamdown className="space-y-2 text-sm leading-relaxed [&_a]:text-emerald-700 [&_a]:underline [&_code]:rounded [&_code]:bg-zinc-100 [&_code]:px-1 [&_code]:py-0.5 dark:[&_code]:bg-zinc-700">
      {text}
    </Streamdown>
  );
}
