// Static title bar for the chat window.
export function ChatHeader() {
  return (
    <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
      <div className="space-y-0.5">
        <h1 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Scout
        </h1>
        <p className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Answers from your notes &amp; GitHub
        </p>
      </div>
    </header>
  );
}
