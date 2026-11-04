export type SearchablePrompt = {
  title: string;
  whenToUse: string;
  category: string;
  fileName: string;
};

const STOP_WORDS = new Set(
  "a an and are do for help how i in is it me my need of on or please that the this to want with".split(
    " ",
  ),
);

// Everyday words mapped to the words the prompts actually use.
const SYNONYMS: Record<string, string[]> = {
  boss: ["manager"],
  broken: ["bug", "error"],
  crash: ["error", "bug"],
  crashed: ["error", "bug"],
  crashing: ["error", "bug"],
  exception: ["error"],
  failing: ["error", "bug"],
  password: ["login", "auth"],
  signin: ["login"],
  signup: ["login"],
  speed: ["slow", "performance"],
  stuck: ["unstick", "blocked"],
};

// The last word may still be mid-typing, so it can match the start of a word.
// Shorter text would match too much: "pr" must not find "prompt".
const MIN_PREFIX_LENGTH = 3;

const TITLE_WEIGHT = 3;

type Term = { words: string[]; allowPrefix: boolean };

function wordsOf(text: string): string[] {
  return text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

function singular(word: string): string {
  return word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word;
}

function parseQuery(query: string): Term[] {
  const words = wordsOf(query).filter((word) => !STOP_WORDS.has(word));

  return words.map((word, index) => ({
    words: [word, ...(SYNONYMS[word] ?? [])],
    allowPrefix: index === words.length - 1 && word.length >= MIN_PREFIX_LENGTH,
  }));
}

function termMatches(term: Term, candidates: string[]): boolean {
  return term.words.some((word) =>
    candidates.some(
      (candidate) =>
        singular(candidate) === singular(word) ||
        (term.allowPrefix && candidate.startsWith(word)),
    ),
  );
}

function scorePrompt(prompt: SearchablePrompt, terms: Term[]) {
  const titleWords = wordsOf(prompt.title);
  const otherWords = wordsOf(
    `${prompt.whenToUse} ${prompt.category} ${prompt.fileName.replace(/\.md$/, "")}`,
  );

  let matched = 0;
  let score = 0;
  for (const term of terms) {
    if (termMatches(term, titleWords)) {
      matched += 1;
      score += TITLE_WEIGHT;
    } else if (termMatches(term, otherWords)) {
      matched += 1;
      score += 1;
    }
  }
  return { matched, score };
}

/**
 * Finds prompts by their title, description, category and file name, never the
 * prompt body: every body shares the same boilerplate, so body matches are
 * noise. Prompts matching every word come first. If none do, returns the
 * closest partial matches with `exact: false`.
 */
export function searchPrompts<T extends SearchablePrompt>(
  prompts: T[],
  query: string,
): { results: T[]; exact: boolean } {
  const terms = parseQuery(query);
  if (terms.length === 0) return { results: prompts, exact: true };

  const scored = prompts
    .map((prompt) => ({ prompt, ...scorePrompt(prompt, terms) }))
    .filter(({ matched }) => matched > 0);

  const complete = scored.filter(({ matched }) => matched === terms.length);
  const hits = complete.length > 0 ? complete : scored;

  return {
    results: hits
      .sort((a, b) => b.matched - a.matched || b.score - a.score)
      .map(({ prompt }) => prompt),
    exact: complete.length > 0,
  };
}
