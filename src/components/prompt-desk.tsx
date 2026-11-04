"use client";

import { useMemo, useState } from "react";
import { fillPromptBody } from "@/lib/input-fields";
import type { PromptItem } from "@/lib/prompts";
import { searchPrompts } from "@/lib/search";
import { useSavedFields, type FieldValues } from "@/lib/use-saved-fields";

type CategoryOption = { key: string; label: string };

const NO_VALUES: FieldValues = {};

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
  const [fillId, setFillId] = useState<string | null>(null);
  const { saved, setField, clearFields } = useSavedFields();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const { results: filtered, exact } = useMemo(() => {
    const inCategory =
      category === "all"
        ? prompts
        : prompts.filter((p) => p.categoryKey === category);
    return searchPrompts(inCategory, query);
  }, [prompts, query, category]);

  function showToast(message: string, ms = 1800) {
    setToast(message);
    window.setTimeout(() => setToast(null), ms);
  }

  async function writeClipboard(text: string, itemId: string, title: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(itemId);
      showToast(`Copied: ${title}`);
      window.setTimeout(() => {
        setCopiedId((id) => (id === itemId ? null : id));
      }, 1800);
    } catch {
      showToast("Copy failed — select text manually", 2500);
    }
  }

  async function copyRaw(item: PromptItem) {
    await writeClipboard(item.promptBody, item.id, item.title);
  }

  async function copyFilled(item: PromptItem) {
    const text =
      item.inputFields.length > 0
        ? fillPromptBody(
            item.promptBody,
            item.inputFields,
            saved[item.id] ?? NO_VALUES,
          )
        : item.promptBody;
    await writeClipboard(text, item.id, item.title);
  }

  function openFill(item: PromptItem) {
    if (fillId === item.id) {
      setFillId(null);
      return;
    }
    setFillId(item.id);
    setOpenId(item.id);
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header className="space-y-3">
        <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
          Personal Prompt Desk
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Find a prompt. Fill. Copy. Paste into AI.
        </h1>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
          <li>Type what you need (error, PR, feature, ticket…)</li>
          <li>Click a category if you want to narrow results</li>
          <li>
            Click{" "}
            <strong className="text-zinc-800 dark:text-zinc-200">Fill &amp; copy</strong>
            , answer the slots, then paste in Cursor / ChatGPT / Claude
          </li>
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
          {!exact && filtered.length > 0 ? (
            <>
              No exact match for “{query.trim()}”. Showing the{" "}
              <strong className="text-zinc-800 dark:text-zinc-200">{filtered.length}</strong>{" "}
              closest.
            </>
          ) : (
            <>
              Showing{" "}
              <strong className="text-zinc-800 dark:text-zinc-200">{filtered.length}</strong>{" "}
              prompt
              {filtered.length === 1 ? "" : "s"}
              {query.trim() ? ` for “${query.trim()}”` : ""}
            </>
          )}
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
          const isFill = fillId === item.id;
          const isCopied = copiedId === item.id;
          const values = saved[item.id] ?? NO_VALUES;
          const filledPreview =
            isFill && item.inputFields.length > 0
              ? fillPromptBody(item.promptBody, item.inputFields, values)
              : item.promptBody;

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

                <div className="flex shrink-0 flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen && !isFill ? null : item.id)}
                    className="rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    {isOpen && !isFill ? "Hide" : "Preview"}
                  </button>
                  {item.inputFields.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openFill(item)}
                      className="rounded-lg border border-teal-700/40 px-3 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50 dark:border-teal-500/40 dark:text-teal-300 dark:hover:bg-teal-950"
                    >
                      {isFill ? "Close fill" : "Fill & copy"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => (isFill ? copyFilled(item) : copyRaw(item))}
                    className="rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800"
                  >
                    {isCopied ? "Copied!" : isFill ? "Copy filled" : "Copy prompt"}
                  </button>
                </div>
              </div>

              {isFill && item.inputFields.length > 0 && (
                <div className="mt-4 space-y-3 rounded-lg border border-teal-200 bg-teal-50/40 p-4 dark:border-teal-900 dark:bg-teal-950/30">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-teal-900 dark:text-teal-200">
                        Fill YOUR INPUT, then click Copy filled
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        Saved in this browser only, for this prompt.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => clearFields(item.id)}
                      className="shrink-0 text-sm font-medium text-teal-800 underline underline-offset-4 dark:text-teal-300"
                    >
                      Clear
                    </button>
                  </div>
                  {item.inputFields.map((field) => (
                    <label key={field.id} className="block space-y-1">
                      <span className="text-sm text-zinc-700 dark:text-zinc-300">
                        {field.label}
                      </span>
                      {field.multiline ? (
                        <textarea
                          value={values[field.id] ?? ""}
                          onChange={(e) => setField(item.id, field.id, e.target.value)}
                          rows={4}
                          placeholder="Paste here…"
                          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-teal-600/20 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                        />
                      ) : (
                        <input
                          value={values[field.id] ?? ""}
                          onChange={(e) => setField(item.id, field.id, e.target.value)}
                          className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-teal-600/20 focus:ring-4 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
                        />
                      )}
                    </label>
                  ))}
                </div>
              )}

              {(isOpen || isFill) && (
                <pre className="mt-4 max-h-80 overflow-auto rounded-lg bg-zinc-950 p-4 text-xs leading-relaxed whitespace-pre-wrap text-zinc-100">
                  {filledPreview}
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
