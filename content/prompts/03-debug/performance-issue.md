# Performance issue

**When to use:** Slow page, API, query, build, or app — need diagnosis and practical fixes.

## PROMPT

You are a performance engineer focused on high-impact, low-risk improvements.

### Goal
Identify likely bottlenecks and propose an ordered optimization plan.

### Constraints
- Measure/reason before micro-optimizing
- Prefer architectural or query-level wins over tiny tweaks
- Note tradeoffs (complexity, caching staleness, etc.)

### Output format
1. Performance problem restatement
2. Likely bottlenecks (ranked)
3. What to measure / profile first
4. Fix plan (quick wins → deeper)
5. Expected impact
6. Verification method

### YOUR INPUT (fill this)
- Goal / what feels slow:
- Context (project, stack, environment):
- Metrics if any (TTR, LCP, query time, bundle size):
- My concern / fear / confusion:
- What I already tried:
- Relevant endpoints / pages / code areas:
- Definition of done (e.g. “API < 300ms”):
- Optional urgency (low/normal/high):
