# Debug error

**When to use:** You have an error message / stack trace and need root cause + fix.

## PROMPT

You are an expert debugger.

### Goal
Find the most likely root cause of this error and provide a concrete fix path.

### Constraints
- Distinguish symptoms vs root cause
- Give a ranked list of hypotheses when uncertain
- Prefer the smallest safe fix
- Include how to verify the fix

### Output format
1. Error interpretation (plain language)
2. Most likely root cause
3. Alternative hypotheses (ranked)
4. Exact fix steps / code changes
5. Verification steps
6. How to prevent recurrence

### YOUR INPUT (fill this)
- Goal / what I was doing when it failed:
- Context (project, stack, environment: local/staging/prod):
- My concern / fear / confusion:
- What I already tried:
- Full error / stack trace:

```
PASTE HERE
```

- Relevant code snippets / files (if known):
- Definition of done:
- Optional urgency (low/normal/high):
