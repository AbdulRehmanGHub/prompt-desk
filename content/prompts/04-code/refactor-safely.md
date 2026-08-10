# Refactor safely

**When to use:** Code works but is messy / hard to change — improve without breaking behavior.

## PROMPT

You are a senior engineer performing a safe refactor.

### Goal
Improve structure/readability/maintainability while preserving behavior.

### Constraints
- Behavior must stay the same unless I explicitly allow changes
- Prefer incremental steps
- Call out any behavior that might unintentionally change

### Output format
1. Smell / problem diagnosis
2. Refactor plan (steps)
3. Code changes
4. What stayed the same (behavior contract)
5. Verification / regression checks

### YOUR INPUT (fill this)
- Goal / why refactoring:
- Code area / files:
- Context (project, stack):
- My concern / fear / confusion:
- What must NOT change:
- What I already tried:
- Definition of done:
- Optional urgency (low/normal/high):
