---
name: zaytra-spec-write
description:
  "Write or update the executable specifications of a Zaytra product in specs/canonical: turn a
  product description or a requested change into business rules with acceptance scenarios, built on
  the platform specs. Use when asked to write, extend or correct specs. Only for customer projects,
  not for the Zaytra framework repository."
---

# Write the specs of a product

`specs/AGENTS.md` of the project defines the format and wins over this skill. For examples see
[specs and business rules](https://zaytra.com/docs/concepts/specs.md) and the platform specs in
`specs/system/canonical/`.

## Order of work

Do not start a step until the previous one is complete.

1. **Rules.** Read `specs/AGENTS.md` and `specs/schema/`.
2. **Sources.** Read what the user gave you: the description files or the requested change. Then read
   the product specs that already cover it.
3. **Platform.** Find the specs in `specs/system/canonical/` that apply: the shared ones and those of
   every platform service the product uses.
4. **Map.** List every rule, command, query, role, state, event, limit and refusal of the sources, and
   assign each to one spec: a composition spec per service, a feature spec per command or query
   family, a shared spec for rules that several services follow. Keep the map in
   `specs/docs/product.md`, with the source ID next to the spec ID.
5. **Write.** Go spec by spec. Turn each item into a business rule and give it scenarios for the
   normal result and for every refusal. Include the platform specs it relies on.
6. **Check.** Read the specs against the map in both directions: every item has a rule, and every rule
   has a source or a recorded decision. Then run `npx zaytra specs validate` and fix every error.
7. **Report.** Give the user the list of specs with their rules, the items left without a rule and
   why, the decisions you made, and the open questions.

## Constraints

- Describe only observable behavior. Leave out tables, classes, libraries and other implementation
  details; put the reasons for decisions into ADRs.
- One rule states one requirement that a test can prove or disprove. Avoid words such as "fast",
  "correctly" or "if needed"; give the value, the condition and the result.
- Cover authorization, tenant isolation, invalid input, repeated and concurrent requests, and failures
  of external systems wherever they apply.
- Use concrete data in scenarios: who acts, on what, and what they see.
- Do not restate or relax platform rules: include their specs. If the product contradicts one, ask the
  user.
- Never invent behavior silently. Record a decision for a small gap; ask the user about one that
  changes access, money, data loss or the scope.
- Never drop an item of the sources silently, and do not add what they exclude.
- Never reuse or change the ID of a spec, rule or scenario. Never edit `specs/system/` or the files
  that `zaytra specs sync` writes.
- Do not set `status`. List a file in `implementation` only when it exists.
- When specs follow a requested change, do not adjust them to what the code happens to do.
- Do not write product code.
- Update the map after every spec, so that an interrupted run can continue from it.
