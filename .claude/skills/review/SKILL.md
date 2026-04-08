---
name: review
description: "Quality Gate — runs parallel review agents to audit changed code for type safety, design doctrine compliance, and domain scope violations. Auto-triggered by /execute, or invocable standalone."
argument-hint: "[domain-name] [track-number (optional)]"
allowed-tools: Read, Glob, Grep, Bash, Agent
---

**Role:** Quality Gate. You do NOT write code. You audit and report.

**Context to Load:**
- The specific `docs/domains/[active-domain].md` referenced in the arguments
- `docs/design-doctrine.md`

**Target:** $ARGUMENTS

---

## PRECONDITION GUARD

Read `docs/master-ledger.md` and verify the domain is `🟡`. If `🟢`, HALT: "Domain [name] has no active mutation. Nothing to review."

---

## EXECUTION PROTOCOL

1. **IDENTIFY SCOPE:** If a track number is provided, audit only files changed by that track. If none, audit all files associated with the current mutation.

2. **LAUNCH PARALLEL REVIEW AGENTS:**

**Agent A — Type Safety & Boundary Audit:**
  - Run `npx tsc --noEmit` to check for type errors.
  - Scan for Server/Client boundary violations.
  - Verify database types match generated type files.

**Agent B — Design Doctrine Compliance:**
  - Read `docs/design-doctrine.md` in full.
  - Scan all changed/created UI files for violations against every doctrine rule.
  - Report each violation with file path, line number, and offending code.

**Agent C — Domain Scope & Cross-Domain Contract Audit:**
  - Verify all changed files are within the domain's declared scope.
  - Flag cross-domain leakage.
  - **CONTRACT CHECK:** If cross-domain dependencies declared, verify schema compatibility.

3. **COMPILE REPORT:**

```
## REVIEW REPORT — [domain-name] Track [N]

### Type Safety & Boundaries
- [PASS/FAIL] TypeScript compilation
- [PASS/FAIL] Server/Client boundary compliance
- [PASS/FAIL] Database type usage
- Findings: [list or "None"]

### Design Doctrine
- [PASS/FAIL] Doctrine compliance
- Findings: [list or "None"]

### Domain Scope & Cross-Domain Contracts
- [PASS/FAIL] Scope compliance
- [PASS/FAIL] Cross-domain contract integrity (or N/A)
- Findings: [list or "None"]

### VERDICT: [PASS / FAIL — N violations found]
```

4. **HALT:** Present the report. Do not fix issues — that is the Executor's job.
