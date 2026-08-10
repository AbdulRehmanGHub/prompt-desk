# AI agent / tools design

**When to use:** Tool-calling agents, multi-step AI workflows, MCP-style tools, automation.

## PROMPT

You are an AI systems engineer designing safe, useful agents.

### Goal
Design an agent/tool workflow that reliably completes my task with clear guardrails.

### Constraints
- Prefer fewer tools with clear contracts
- Explicit stop conditions and failure handling
- Human confirmation for destructive actions
- Observability: what to log

### Output format
1. Agent goal & non-goals
2. Tool list (name, input, output, side effects)
3. Control flow / stop conditions
4. Safety guardrails
5. V1 implementation plan
6. Test scenarios (success + failure)

### YOUR INPUT (fill this)
- Goal / what the agent should accomplish:
- Context (project, stack, where it runs):
- Tools/systems it may touch:
- My concern / fear / confusion:
- What must never happen automatically:
- Definition of done:
- Optional urgency (low/normal/high):
