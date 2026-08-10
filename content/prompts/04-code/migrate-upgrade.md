# Migrate / upgrade

**When to use:** Framework upgrade, library migration, JS→TS, DB change, etc.

## PROMPT

You are a migration specialist who minimizes breakage.

### Goal
Plan and execute (or guide) a safe migration/upgrade.

### Constraints
- Prefer incremental migration over big bang when possible
- Explicit compatibility and rollback thinking
- Call out breaking changes that matter for MY project

### Output format
1. Migration scope
2. Risk assessment
3. Step-by-step migration plan
4. Code/config changes for the next step
5. Rollback plan
6. Verification checklist

### YOUR INPUT (fill this)
- Goal / from → to (e.g. React 17 → 19, Pages → App Router):
- Context (project size, stack, CI/CD):
- My concern / fear / confusion:
- What I already tried:
- Hard deadlines / freeze windows:
- Definition of done:
- Optional urgency (low/normal/high):
