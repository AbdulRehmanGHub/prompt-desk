"use client";

import { useSyncExternalStore } from "react";

export type FieldValues = Record<string, string>;

type SavedFields = Record<string, FieldValues>;

const STORAGE_KEY = "prompt-desk:fields:v1";
const EMPTY: SavedFields = {};

const listeners = new Set<() => void>();
let cache: SavedFields | null = null;

function read(): SavedFields {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as SavedFields;
  } catch {
    cache = {};
  }
  return cache;
}

function write(next: SavedFields) {
  cache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be full or blocked. The form still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Keeps what the user typed, separately for each prompt, in this browser only,
 * so it survives a refresh and never leaks into a different prompt.
 */
export function useSavedFields() {
  const saved = useSyncExternalStore(subscribe, read, () => EMPTY);

  function setField(promptId: string, fieldId: string, value: string) {
    const current = read();
    write({
      ...current,
      [promptId]: { ...current[promptId], [fieldId]: value },
    });
  }

  function clearFields(promptId: string) {
    const remaining = { ...read() };
    delete remaining[promptId];
    write(remaining);
  }

  return { saved, setField, clearFields };
}
