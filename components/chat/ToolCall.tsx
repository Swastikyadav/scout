// Presentational, animated indicator for a single tool call.
// Knows nothing about static vs dynamic tools — it just renders the 4 states.
export type ToolState =
  | "input-streaming"
  | "input-available"
  | "approval-requested"
  | "approval-responded"
  | "output-available"
  | "output-denied"
  | "output-error";

export function ToolCall({
  name,
  state,
  detail,
  errorText,
}: {
  name: string;
  state: ToolState;
  detail?: string;
  errorText?: string;
}) {
  if (state === "output-error") {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs text-red-700 dark:bg-red-950/50 dark:text-red-300">
        <span aria-hidden>⚠️</span>
        <span>
          {name} failed{errorText ? `: ${errorText}` : ""}
        </span>
      </span>
    );
  }

  // Anything that isn't a final success/denied/error state is still "in flight".
  const running = state !== "output-available" && state !== "output-denied";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs ${
        running
          ? "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
          : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
      }`}
    >
      {running ? (
        <span className="size-3 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-600 dark:border-t-zinc-300" />
      ) : (
        <span aria-hidden>✓</span>
      )}
      <span className={running ? "animate-pulse" : undefined}>
        {running ? "Calling" : "Used"} {name}
        {detail ? `: "${detail}"` : running ? "…" : ""}
      </span>
    </span>
  );
}
