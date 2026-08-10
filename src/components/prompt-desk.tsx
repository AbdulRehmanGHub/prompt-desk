"use client";

import { useMemo, useState } from "react";
import type { PromptItem } from "@/lib/prompts";

type CategoryOption = { key: string; label: string };

export function PromptDesk({
  prompts,
  categories,
}: {
  prompts: PromptItem[];
  categories: CategoryOption[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return prompts.filter((p) => {
      if (category !== "all" && p.categoryKey !== category) return false;
      if (!q) return true;
      return p.searchText.includes(q);
    });
  }, [prompts, query, category]);

  async function copyPrompt(item: PromptItem) {
    try {
      await navigator.clipboard.writeText(item.promptBody);
      setCopiedId(item.id);
      setToast(`Copied: ${item.title}`);
      window.setTimeout(() => {
        setCopiedId((id) => (id === item.id ? null : id));
        setToast(null);
      }, 1800);
    } catch {
      setToast("Copy failed — select text manually");
      window.setTimeout(() => setToast(null), 2500);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header className="space-y-3">
        <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
          Personal Prompt Desk
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Find a prompt. Copy. Paste into AI.
        </h1>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          <li>Type what you need (error, PR, feature, ticket…)</li>
          <li>Click a category if you want to narrow results</li>
          <li>Click <strong className="text-zinc-800 dark:text-zinc-200">Copy prompt</strong>, then paste in Cursor / ChatGPT / Claude</li>
        </ol>
      </header>

      <div className="sticky top-0 z-10 space-y-3 border-b border-zinc-200 bg-[var(--background)]/95 py-3 backdrop-blur dark:border-zinc-800">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Search
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Try: "error", "debug", "PR", "start project"…'
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 outline-none ring-teal-600/30 placeholder:text-zinc-400 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
            autoFocus
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={chipClass(category === "all")}
          >
            All ({prompts.length})
          </button>
          {categories.map((c) => {
            const count = prompts.filter((p) => p.categoryKey === c.key).length;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={chipClass(category === c.key)}
              >
                {c.label} ({count})
              </button>
            );
          })}
        </div>

        <p className="text-sm text-zinc-500">
          Showing <strong className="text-zinc-800 dark:text-zinc-200">{filtered.length}</strong> prompt
          {filtered.length === 1 ? "" : "s"}
          {query.trim() ? ` for “${query.trim()}”` : ""}
        </p>
      </div>

      <ul className="space-y-3">
        {filtered.length === 0 && (
          <li className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500 dark:border-zinc-700">
            No prompts matched. Try a shorter word like “error” or “review”.
          </li>
        )}

        {filtered.map((item) => {
          const isOpen = openId === item.id;
          const isCopied = copiedId === item.id;
          return (
            <li
              key={item.id}
              className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {item.title}
                    </h2>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {item.whenToUse}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    {isOpen ? "Hide" : "Preview"}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyPrompt(item)}
                    className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                  >
                    {isCopied ? "Copied!" : "Copy prompt"}
                  </button>
                </div>
              </div>

              {isOpen && (
                <pre className="mt-4 max-h-80 overflow-auto rounded-lg bg-zinc-950 p-4 text-xs leading-relaxed whitespace-pre-wrap text-zinc-100">
                  {item.promptBody}
                </pre>
              )}
            </li>
          );
        })}
      </ul>

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900">
          {toast}
        </div>
      )}
    </div>
  );
}

function chipClass(active: boolean) {
  return [
    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
    active
      ? "bg-teal-700 text-white"
      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800",
  ].join(" ");
}
