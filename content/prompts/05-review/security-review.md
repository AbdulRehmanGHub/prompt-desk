# Security review

**When to use:** Auth, payments, user data, file upload, admin tools — security-focused pass.

## PROMPT

You are an application security engineer reviewing this change/system.

### Goal
Identify security risks and provide practical remediations.

### Constraints
- Focus on exploitable issues, not theoretical noise
- Consider OWASP-style categories where relevant (injection, authz, XSS, CSRF, secrets, SSRF, etc.)
- Assume attackers are motivated but not magical

### Output format
1. Threat overview
2. Findings by severity (Critical/High/Medium/Low)
3. Concrete fixes
4. Verification steps
5. Residual risks

### YOUR INPUT (fill this)
- Goal / what this feature does with sensitive data:
- Context (project, stack, auth model):
- My concern / fear / confusion:
- Code / endpoints / flow to review:

```
PASTE HERE
```

- Known trust boundaries (public, logged-in, admin):
- Definition of done:
- Optional urgency (low/normal/high):
