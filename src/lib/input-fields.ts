export type InputField = {
  id: string;
  label: string;
  /** True when the markdown field is followed by a ``` PASTE HERE ``` block */
  multiline: boolean;
};

/**
 * Parse `- Label:` lines (and optional PASTE HERE fences) under ### YOUR INPUT.
 */
export function parseInputFields(promptBody: string): InputField[] {
  const marker = "### YOUR INPUT";
  const start = promptBody.indexOf(marker);
  if (start < 0) return [];

  const section = promptBody.slice(start);
  const lines = section.split("\n");
  const fields: InputField[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const bullet = line.match(/^-\s+(.+?):\s*$/);
    if (bullet) {
      const label = bullet[1].trim();
      let multiline = false;
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === "") j++;
      if (j < lines.length && lines[j].trim().startsWith("```")) {
        multiline = true;
        j++;
        while (j < lines.length && !lines[j].trim().startsWith("```")) j++;
        i = j;
      }
      const id = slugify(label);
      fields.push({ id, label, multiline });
    }
    i++;
  }

  return fields;
}

export function fillPromptBody(
  promptBody: string,
  fields: InputField[],
  values: Record<string, string>,
): string {
  const marker = "### YOUR INPUT";
  const start = promptBody.indexOf(marker);
  if (start < 0) return promptBody;

  const head = promptBody.slice(0, start).trimEnd();
  const lines: string[] = ["### YOUR INPUT (fill this)"];

  for (const field of fields) {
    const value = (values[field.id] ?? "").trim();
    if (field.multiline) {
      lines.push(`- ${field.label}:`);
      lines.push("");
      lines.push("```");
      lines.push(value || "PASTE HERE");
      lines.push("```");
      lines.push("");
    } else {
      lines.push(`- ${field.label}: ${value}`);
    }
  }

  return `${head}\n\n${lines.join("\n").trimEnd()}\n`;
}

function slugify(label: string) {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}
