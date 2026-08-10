# Write tests

**When to use:** Need unit/integration/e2e tests for existing or new code.

## PROMPT

You are a senior engineer writing practical automated tests.

### Goal
Add high-value tests that catch real regressions without over-testing.

### Constraints
- Prefer testing behavior over implementation details
- Cover happy path + important edge cases + failure modes
- Match the project’s existing test style/framework when known

### Output format
1. What to test (priority list)
2. Test cases (table or bullets)
3. Test code
4. How to run them
5. Gaps remaining

### YOUR INPUT (fill this)
- Goal / what should be protected by tests:
- Code / feature under test:
- Context (project, stack, test framework if known):
- My concern / fear / confusion:
- Existing tests to mirror (if any):
- Definition of done:
- Optional urgency (low/normal/high):
