import assert from "node:assert/strict";
import test from "node:test";
import { fillPromptBody } from "../src/lib/input-fields.ts";
import { searchPrompts } from "../src/lib/search.ts";

const prompts = [
  {
    title: "Start new project",
    whenToUse: "Greenfield project",
    category: "Start",
    fileName: "start-new-project.md",
  },
  {
    title: "PR description",
    whenToUse: "Opening a pull request",
    category: "Review",
    fileName: "pr-description.md",
  },
  {
    title: "Debug error",
    whenToUse: "You have an error message",
    category: "Debug",
    fileName: "debug-error.md",
  },
  {
    title: "Improve prompt",
    whenToUse: "You are writing a prompt",
    category: "AI",
    fileName: "improve-prompt.md",
  },
  {
    title: "Explain to non-tech",
    whenToUse: "Explain a topic to a manager",
    category: "Work",
    fileName: "explain-to-non-tech.md",
  },
];

const titles = (query) =>
  searchPrompts(prompts, query).results.map((prompt) => prompt.title);

test("short words only match whole words", () => {
  assert.deepEqual(titles("PR"), ["PR description"]);
});

test("search words don't need to sit next to each other", () => {
  assert.deepEqual(titles("start project"), ["Start new project"]);
});

test("the last word matches while it is still being typed", () => {
  assert.deepEqual(titles("deb"), ["Debug error"]);
});

test("everyday words find the right prompt", () => {
  assert.deepEqual(titles("explain to my boss"), ["Explain to non-tech"]);
});

test("falls back to the closest prompts when nothing matches every word", () => {
  const { results, exact } = searchPrompts(prompts, "my app crashed");
  assert.equal(exact, false);
  assert.equal(results[0].title, "Debug error");
});

test("an empty search shows every prompt", () => {
  assert.equal(titles("  ").length, prompts.length);
});

const body = "## PROMPT\n\nDo the task.\n\n### YOUR INPUT (fill this)\n";
const fields = [{ id: "error", label: "Full error", multiline: true }];

test("a blank paste box sends no placeholder text", () => {
  assert.ok(!fillPromptBody(body, fields, {}).includes("PASTE HERE"));
});

test("a filled paste box keeps its text fenced", () => {
  const filled = fillPromptBody(body, fields, { error: "it broke" });
  assert.ok(filled.includes("```\nit broke\n```"));
});
