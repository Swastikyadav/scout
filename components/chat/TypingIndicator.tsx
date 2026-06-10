// Bouncing dots shown after a question is sent but before the stream begins.
export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl rounded-bl-sm border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800">
        <span className="flex gap-1">
          <span className="size-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.3s]" />
          <span className="size-2 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.15s]" />
          <span className="size-2 animate-bounce rounded-full bg-zinc-400" />
        </span>
      </div>
    </div>
  );
}
