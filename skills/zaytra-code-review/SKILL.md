---
name: zaytra-code-review
description:
  "Review the current diff of a Zaytra project against its specifications and fix every mismatch:
  reread the platform specs in specs/system and the product specs in specs/canonical, check the
  changed code rule by rule and correct it."
---

# Review the diff against the specs and fix mismatches

The project's own instructions and `specs/AGENTS.md` take precedence over this skill, except for the
ban on running checks and scripts.

## Order of work

Do not start a step until the previous one is complete.

- **Scope.** Take the whole current diff: staged, unstaged and untracked files.
- **Specs.** Reread the rules in `specs/AGENTS.md`, then every product spec that covers
   the changed code with everything it includes, and the platform
   specs and public documentation in `specs/system/` that apply to it.
- **Review.** Check the changed code, with the surrounding code it depends on, against each rule and
   its scenarios, and record the file and line that prove the result. Then look for behavior the
   diff adds, changes or removes without a spec, and for spec changes without code.
- **Fix.** Correct the code for every mismatch, then check the rule again.
- **Finish.** Review your own changes against the affected rules.
- **Report.** Give the checked and total counts, each mismatch with its rule ID, location and fix,
   the remaining mismatches, blocked rules with reasons, and say that no checks were run.

## Constraints

- Never run checks or scripts: no tests, builds, linters, type checks, code generation, `zaytra`
  commands or scripts of your own. Only read and search files, view the diff with git and edit code.
- Stop and tell the user if the diff is empty or the specs are missing.
- Cover every file of the diff. Name the files that no spec applies to; never skip one silently.
- Read the specs themselves. Never rely on memory, code comments or test names instead of them.
- The spec is the source of truth. Never change, weaken or remove a requirement to match the code.
- Never edit `specs/system/` or installed packages; report platform defects with steps to reproduce.
- Never mark a rule as `matches` without having read the code that implements it. A passing test
  alone is not proof.
- Fix only mismatches that the diff introduces or touches. Report other problems, including
  mismatches in unchanged code, without changing them.
- Fix the cause, in the shared code when the mismatch repeats. Never hide it by weakening a
  test or a check.
- Ask the user when specs contradict each other, a rule is ambiguous, the diff has behavior that no
  spec describes, or a fix loses data or breaks a public contract. Continue with the other rules.
- Claim that the diff complies only when every rule is `matches` or `fixed`.
