import fs from "fs";
import path from "path";
import { parseInputFields, type InputField } from "./input-fields";

export type { InputField };

export type PromptItem = {
  id: string;
  title: string;
  whenToUse: string;
  category: string;
  categoryKey: string;
  fileName: string;
  /** Full text starting at ## PROMPT — what gets copied */
  promptBody: string;
  inputFields: InputField[];
  searchText: string;
};

const CATEGORY_LABELS: Record<string, string> = {
  "00-core": "Core",
  "01-start": "Start",
  "02-continue": "Continue",
  "03-debug": "Debug",
  "04-code": "Code",
  "05-review": "Review",
  "06-github": "GitHub",
  "07-web-mobile": "Web & Mobile",
  "08-ai": "AI",
  "09-work": "Work",
};

export const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS);

function promptsRoot() {
  return path.join(process.cwd(), "content", "prompts");
}

function parsePromptFile(
  categoryKey: string,
  fileName: string,
  raw: string,
): PromptItem {
  const titleMatch = raw.match(/^#\s+(.+)$/m);
  const whenMatch = raw.match(/\*\*When to use:\*\*\s*(.+)$/m);
  const promptIndex = raw.indexOf("## PROMPT");
  const promptBody =
    promptIndex >= 0 ? raw.slice(promptIndex).trim() : raw.trim();

  const title = titleMatch?.[1]?.trim() ?? fileName.replace(/\.md$/, "");
  const whenToUse = whenMatch?.[1]?.trim() ?? "";
  const category = CATEGORY_LABELS[categoryKey] ?? categoryKey;
  const id = `${categoryKey}/${fileName.replace(/\.md$/, "")}`;
  const inputFields = parseInputFields(promptBody);

  return {
    id,
    title,
    whenToUse,
    category,
    categoryKey,
    fileName,
    promptBody,
    inputFields,
    searchText: [title, whenToUse, category, promptBody, fileName]
      .join("\n")
      .toLowerCase(),
  };
}

export function loadAllPrompts(): PromptItem[] {
  const root = promptsRoot();
  const items: PromptItem[] = [];

  if (!fs.existsSync(root)) return items;

  for (const categoryKey of CATEGORY_ORDER) {
    const dir = path.join(root, categoryKey);
    if (!fs.existsSync(dir)) continue;

    const files = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .sort();

    for (const fileName of files) {
      const raw = fs.readFileSync(path.join(dir, fileName), "utf8");
      items.push(parsePromptFile(categoryKey, fileName, raw));
    }
  }

  return items;
}

export function getCategoryLabels() {
  return CATEGORY_ORDER.map((key) => ({
    key,
    label: CATEGORY_LABELS[key],
  }));
}
